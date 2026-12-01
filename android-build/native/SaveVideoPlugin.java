package com.proteus.studio;
import android.content.ContentValues;
import android.net.Uri;
import android.os.Build;
import android.provider.MediaStore;
import android.util.Base64;
import com.getcapacitor.*;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.OutputStream;
@CapacitorPlugin(name="SaveVideo")
public class SaveVideoPlugin extends Plugin {
 @PluginMethod public void save(PluginCall call) {
  if(Build.VERSION.SDK_INT<29){call.reject("Requires Android 10 or newer");return;}
  String name=call.getString("name","Proteus.mp4");
  String data=call.getString("data");
  if(data==null || !name.matches("[A-Za-z0-9_.-]+")){call.reject("Invalid file");return;}
  getBridge().execute(()->{
   Uri uri=null;
   try {
    ContentValues v=new ContentValues();
    v.put(MediaStore.MediaColumns.DISPLAY_NAME,name);
    v.put(MediaStore.MediaColumns.MIME_TYPE,name.endsWith(".webm")?"video/webm":"video/mp4");
    v.put(MediaStore.MediaColumns.RELATIVE_PATH,"Download/Proteus");
    v.put(MediaStore.MediaColumns.IS_PENDING,1);
    android.content.ContentResolver r=getContext().getContentResolver();
    uri=r.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI,v);
    if(uri==null)throw new Exception("Cannot create file");
    try(OutputStream out=r.openOutputStream(uri)){if(out==null)throw new Exception("Cannot open file");out.write(Base64.decode(data,Base64.DEFAULT));}
    v.clear();v.put(MediaStore.MediaColumns.IS_PENDING,0);r.update(uri,v,null,null);
    JSObject result=new JSObject();result.put("path","Download/Proteus/"+name);call.resolve(result);
   }catch(Exception e){if(uri!=null)getContext().getContentResolver().delete(uri,null,null);call.reject(e.getMessage());}
  });
 }
}
