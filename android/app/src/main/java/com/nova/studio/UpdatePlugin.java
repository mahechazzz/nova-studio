package com.nova.studio;

import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.AsyncTask;
import android.os.Environment;
import androidx.core.content.FileProvider;
import com.getcapacitor.JSObject;
import com.getcapacitor.NativePlugin;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;

import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;

@NativePlugin()
public class UpdatePlugin extends Plugin {

    public void downloadAndInstall(PluginCall call) {
        String url = call.getString("url");
        String fileName = call.getString("fileName", "Nova-update.apk");

        if (url == null || url.isEmpty()) {
            call.reject("URL no proporcionada");
            return;
        }

        Context context = getContext().getApplicationContext();
        PackageManager pm = context.getPackageManager();
        boolean canInstall = pm.canRequestPackageInstalls();

        if (!canInstall) {
            call.reject("La app no tiene permiso para instalar paquetes");
            return;
        }

        new DownloadInstallTask(context, call).execute(url, fileName);
    }

    private static class DownloadInstallTask extends AsyncTask<String, Void, String> {
        private final Context context;
        private final PluginCall call;

        DownloadInstallTask(Context context, PluginCall call) {
            this.context = context;
            this.call = call;
        }

        @Override
        protected String doInBackground(String... params) {
            String urlString = params[0];
            String fileName = params[1];
            try {
                URL url = new URL(urlString);
                HttpURLConnection connection = (HttpURLConnection) url.openConnection();
                connection.setRequestMethod("GET");
                connection.setDoOutput(true);
                connection.connect();

                File outputFile = new File(context.getExternalFilesDir(null), fileName);
                OutputStream output = new java.io.FileOutputStream(outputFile);
                InputStream input = connection.getInputStream();

                byte[] buffer = new byte[4096];
                int count;
                while ((count = input.read(buffer)) != -1) {
                    output.write(buffer, 0, count);
                }
                output.close();
                input.close();

                return outputFile.getAbsolutePath();
            } catch (IOException e) {
                return null;
            }
        }

        @Override
        protected void onPostExecute(String filePath) {
            if (filePath == null) {
                call.reject("Error descargando el archivo");
                return;
            }

            File file = new File(filePath);
            Uri apkUri = FileProvider.getUriForFile(
                context,
                "com.nova.studio.fileprovider",
                file
            );

            Intent installIntent = new Intent(Intent.ACTION_VIEW);
            installIntent.setDataAndType(apkUri, "application/vnd.android.package-archive");
            installIntent.setFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_CLEAR_TOP);

            context.startActivity(installIntent);
            call.resolve(JSObject.newInstance().put("path", filePath));
        }
    }
}
