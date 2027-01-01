export interface UpdateInfo {
  available: boolean;
  version: string;
  tag: string;
  body: string;
  url: string;
  assets: Array<{ name: string; url: string; size: number }>;
  downloaded: boolean;
  downloadPath?: string;
}

const GITHUB_OWNER = 'mahechazzz';
const GITHUB_REPO = 'nova-studio';

export class AppUpdater {
  private currentVersion: string;
  private updateInfo: UpdateInfo | null = null;
  private onUpdateAvailable?: (info: UpdateInfo) => void;
  private onUpdateDownloaded?: (info: UpdateInfo) => void;

  constructor(currentVersion: string) {
    this.currentVersion = currentVersion;
  }

  setCallbacks(callbacks: {
    onUpdateAvailable?: (info: UpdateInfo) => void;
    onUpdateDownloaded?: (info: UpdateInfo) => void;
  }) {
    this.onUpdateAvailable = callbacks.onUpdateAvailable;
    this.onUpdateDownloaded = callbacks.onUpdateDownloaded;
  }

  async checkForUpdates(): Promise<UpdateInfo | null> {
    try {
      const res = await fetch(
        `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/releases/latest`,
        { headers: { Accept: 'application/vnd.github+json' } }
      );
      if (!res.ok) {
        console.warn('No se pudo consultar releases de GitHub:', res.status);
        return null;
      }
      const release = await res.json();
      const tag = release.tag_name ?? '';
      const version = tag.replace(/^v/, '');

      const isNewer = this.isNewerVersion(version, this.currentVersion);
      const assets = (release.assets ?? []).map((a: any) => ({
        name: a.name,
        url: a.browser_download_url,
        size: a.size ?? 0,
      }));

      const info: UpdateInfo = {
        available: isNewer,
        version,
        tag,
        body: release.body ?? '',
        url: release.html_url ?? '',
        assets,
        downloaded: false,
      };

      this.updateInfo = info;
      if (isNewer && this.onUpdateAvailable) {
        this.onUpdateAvailable(info);
      }
      return info;
    } catch (err) {
      console.error('Error verificando actualizaciones:', err);
      return null;
    }
  }

  async downloadAsset(assetName: string): Promise<string | null> {
    if (!this.updateInfo) return null;
    const asset = this.updateInfo.assets.find((a) => a.name === assetName);
    if (!asset) return null;

    if (typeof window !== 'undefined' && (window as any).novaElectron) {
      const downloads = await (window as any).novaElectron.downloadFile(asset.url, assetName);
      if (downloads) {
        this.updateInfo.downloaded = true;
        this.updateInfo.downloadPath = downloads.path;
        if (this.onUpdateDownloaded) this.onUpdateDownloaded(this.updateInfo);
        return downloads.path;
      }
    }
    return null;
  }

  async openReleasePage() {
    if (this.updateInfo?.url) {
      if (typeof window !== 'undefined' && (window as any).novaElectron) {
        await (window as any).novaElectron.openExternal(this.updateInfo.url);
      } else if (typeof window !== 'undefined') {
        window.open(this.updateInfo.url, '_blank');
      }
    }
  }

  private isNewerVersion(candidate: string, current: string): boolean {
    const c = candidate.split('.').map(Number);
    const cur = current.split('.').map(Number);
    for (let i = 0; i < Math.max(c.length, cur.length); i++) {
      const a = c[i] ?? 0;
      const b = cur[i] ?? 0;
      if (a > b) return true;
      if (a < b) return false;
    }
    return false;
  }
}

export function createUpdater(currentVersion: string): AppUpdater {
  return new AppUpdater(currentVersion);
}
