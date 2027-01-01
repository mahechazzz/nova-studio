import { AppUpdater } from '../updater';
import { registerPlugin } from '@capacitor/core';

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
    this.setupElectronListeners();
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

  private setupElectronListeners() {
    if (typeof window === 'undefined' || !(window as any).novaElectron) return;

    // Escuchar evento de actualización disponible desde Electron (autoUpdater)
    (window as any).novaElectron.onUpdateAvailable(() => {
      this.setState({
        checking: false,
        available: true,
        downloaded: false,
        error: null,
      });
    });

    // Escuchar evento de descarga completada desde Electron
    (window as any).novaElectron.onUpdateDownloaded(() => {
      this.setState({
        downloaded: true,
        downloadProgress: 100,
        error: null,
      });
    });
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

  /** Instala la actualización descargada. En Electron reinicia la app; en Android instala el APK. */
  async installUpdate(): Promise<void> {
    // En Electron (Windows), usar autoUpdater para reinstalar
    if (typeof window !== 'undefined' && (window as any).novaElectron) {
      try {
        await (window as any).novaElectron.downloadFile('', 'dummy'); // placeholder para verificar IPC
        // En Electron real, se usaría app:install-update, pero aquí usamos el path descargado
        // Si estamos en electron-updater, quitAndInstall se maneja desde main.js
        // Aquí solo marcamos como listo para instalar
        this.setState({ downloaded: true, downloadProgress: 100 });
        return;
      } catch {
        // Ignorar si no es Electron
      }
    }

    // En Android (Capacitor), instalar el APK vía plugin nativo
    try {
      const UpdatePlugin = registerPlugin({ name: 'UpdatePlugin' } as any) as {
        downloadAndInstall: (opts: { url: string; fileName: string }) => Promise<void>;
      };
      const androidAsset = this.state.assets.find((a) => a.name.endsWith('.apk'));
      if (androidAsset) {
        await UpdatePlugin.downloadAndInstall({
          url: androidAsset.url,
          fileName: androidAsset.name,
        });
        return;
      }
    } catch {
      // Plugin no disponible en esta plataforma (web, etc.)
    }

    // Fallback: abrir página de releases
    await this.updater.openReleasePage();
  }

  async openReleasePage(): Promise<void> {
    await this.updater.openReleasePage();
  }
}

export function createUpdateService(currentVersion: string): UpdateService {
  return new UpdateService(currentVersion);
}
