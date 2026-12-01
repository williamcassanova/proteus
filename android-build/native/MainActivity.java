package com.proteus.studio;
import android.os.Bundle;
import com.getcapacitor.BridgeActivity;
public class MainActivity extends BridgeActivity {
 @Override public void onCreate(Bundle savedInstanceState){
  registerPlugin(SaveVideoPlugin.class);
  super.onCreate(savedInstanceState);
 }
}
