export class GitHubService {
  private base = 'https://api.github.com';

  private token: string;

  constructor(token: string) {
    this.token = token;
  }

  private headers() {
    return {
      Authorization: `token ${this.token}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'Nova-AgentEngine',
    };
  }

  private async request(path: string, init: RequestInit = {}) {
    const res = await fetch(`${this.base}${path}`, {
      ...init,
      headers: { ...this.headers(), ...init.headers },
    });
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new Error(`GitHub API ${res.status}: ${text}`);
    }
    return res.json();
  }

  async getUser() {
    return this.request('/user');
  }

  async listRepos() {
    return this.request('/user/repos?per_page=50&sort=updated');
  }

  async createRepo(name: string, description = '', private_: boolean = false) {
    return this.request('/user/repos', {
      method: 'POST',
      body: JSON.stringify({ name, description, private: private_, auto_init: true }),
    });
  }

  async getTree(owner: string, repo: string, path = '') {
    return this.request(`/repos/${owner}/${repo}/contents/${encodeURIComponent(path)}`);
  }

  async getFile(owner: string, repo: string, path: string) {
    return this.request(`/repos/${owner}/${repo}/contents/${encodeURIComponent(path)}`);
  }

  async commitFiles(
    owner: string,
    repo: string,
    branch: string,
    files: { path: string; content: string }[],
    message: string
  ) {
    // Obtener el SHA del commit de referencia de la rama
    const ref = await this.request(`/repos/${owner}/${repo}/git/ref/heads/${encodeURIComponent(branch)}`);
    const commitSha = ref.object.sha;
    const commit = await this.request(`/repos/${owner}/${repo}/git/commits/${commitSha}`);
    const treeSha = commit.tree.sha;

    // Crear blobs para cada archivo
    const blobs = await Promise.all(
      files.map((f) =>
        this.request(`/repos/${owner}/${repo}/git/blobs`, {
          method: 'POST',
          body: JSON.stringify({ content: f.content, encoding: 'utf-8' }),
        })
      )
    );

    // Construir árbol nuevo
    const tree = await this.request(`/repos/${owner}/${repo}/git/trees`, {
      method: 'POST',
      body: JSON.stringify({
        base_tree: treeSha,
        tree: files.map((f, i) => ({
          path: f.path,
          mode: '100644',
          type: 'blob',
          sha: blobs[i].sha,
        })),
      }),
    });

    // Commit
    const newCommit = await this.request(`/repos/${owner}/${repo}/git/commits`, {
      method: 'POST',
      body: JSON.stringify({
        message,
        tree: tree.sha,
        parents: [commitSha],
      }),
    });

    // Actualizar referencia de la rama
    await this.request(`/repos/${owner}/${repo}/git/ref/heads/${encodeURIComponent(branch)}`, {
      method: 'PATCH',
      body: JSON.stringify({ sha: newCommit.sha, force: false }),
    });

    return newCommit;
  }

  async enablePages(owner: string, repo: string) {
    return this.request(`/repos/${owner}/${repo}/pages`, {
      method: 'POST',
      body: JSON.stringify({ source: { branch: 'gh-pages', path: '/' } }),
    });
  }

  async pagesStatus(owner: string, repo: string) {
    return this.request(`/repos/${owner}/${repo}/pages`);
  }

  async createRelease(
    owner: string,
    repo: string,
    tag: string,
    name: string,
    body = ''
  ) {
    return this.request(`/repos/${owner}/${repo}/releases`, {
      method: 'POST',
      body: JSON.stringify({ tag_name: tag, name, body, draft: false, prerelease: false }),
    });
  }

  async uploadReleaseAsset(owner: string, repo: string, releaseId: number, file: File) {
    const url = `https://uploads.github.com/repos/${owner}/${repo}/releases/${releaseId}/assets?name=${encodeURIComponent(file.name)}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        ...this.headers(),
        'Content-Type': 'application/octet-stream',
        'Content-Length': String(file.size),
      },
      body: file,
    });
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new Error(`Upload asset ${res.status}: ${text}`);
    }
    return res.json();
  }
}
