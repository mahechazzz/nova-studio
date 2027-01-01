import { AppUpdater } from '../updater';

export interface UpdateState {
  checking: boolean;
  available: boolean;
  version: string;
  tag: string;
  body: string;
  url: string;
  assets: Array<{ name: string; url: string; size: number }>;
  downloaded: boolean;
  downloadProgress: number;
  error: string | null;
}

export class UpdateService {
  private updater: AppUpdater;
  private state: UpdateState = {
    checking: false,
    available: false,
    version: '',
    tag: '',
    body: '',
    url: '',
    assets: [],
    downloaded: false,
    downloadProgress: 0,
    error: null,
  };
  private listeners: Array<(state: UpdateState) => void> = [];

  constructor(currentVersion: string) {
    this.updater = new AppUpdater(currentVersion);
  }

  getState(): UpdateState {
    return this.state;
  }

  onChange(listener: (state: UpdateState) => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private setState(patch: Partial<UpdateState>) {
    this.state = { ...this.state, ...patch };
    this.listeners.forEach((l) => l(this.state));
  }

  async checkForUpdates(): Promise<void> {
    this.setState({ checking: true, error: null });
    try {
      const info = await this.updater.checkForUpdates();
      if (info) {
        this.setState({
          checking: false,
          available: info.available,
          version: info.version,
          tag: info.tag,
          body: info.body,
          url: info.url,
          assets: info.assets,
        });
      } else {
        this.setState({ checking: false, error: 'No se pudo consultar las actualizaciones' });
      }
    } catch (err: any) {
      this.setState({ checking: false, error: err?.message ?? 'Error desconocido' });
    }
  }

  async downloadAsset(assetName: string): Promise<void> {
    this.setState({ downloadProgress: 0 });
    try {
      const path = await this.updater.downloadAsset(assetName);
      if (path) {
        this.setState({ downloaded: true, downloadProgress: 100 });
      } else {
        this.setState({ error: 'No se pudo descargar el archivo' });
      }
    } catch (err: any) {
      this.setState({ error: err?.message ?? 'Error descargando' });
    }
  }

  async openReleasePage(): Promise<void> {
    await this.updater.openReleasePage();
  }
}

export function createUpdateService(currentVersion: string): UpdateService {
  return new UpdateService(currentVersion);
}
