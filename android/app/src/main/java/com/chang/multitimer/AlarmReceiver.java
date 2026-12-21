package com.chang.multitimer;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

public class AlarmReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        String label = intent.getStringExtra("label");
        Intent ringIntent = new Intent(context, AlarmRingActivity.class);
        ringIntent.putExtra("label", label != null ? label : "計時器時間到");
        ringIntent.addFlags(
            Intent.FLAG_ACTIVITY_NEW_TASK |
            Intent.FLAG_ACTIVITY_CLEAR_TOP |
            Intent.FLAG_ACTIVITY_SINGLE_TOP
        );
        context.startActivity(ringIntent);
    }
}
