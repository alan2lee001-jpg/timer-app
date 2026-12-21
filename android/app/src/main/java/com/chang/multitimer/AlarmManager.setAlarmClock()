package com.chang.multitimer;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.provider.Settings;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "AlarmPlugin")
public class AlarmPlugin extends Plugin {

    @PluginMethod
    public void scheduleAlarm(PluginCall call) {
        long triggerAtMs = call.getLong("triggerAtMs", 0L);
        String label = call.getString("label", "計時器時間到");
        Context ctx = getContext();
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);

        if (triggerAtMs <= System.currentTimeMillis()) {
            call.reject("triggerAtMs 必須大於目前時間");
            return;
        }

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S && am != null && !am.canScheduleExactAlarms()) {
            Intent intent = new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM);
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            ctx.startActivity(intent);
            call.reject("需要精準鬧鐘權限");
            return;
        }

        Intent alarmIntent = new Intent(ctx, AlarmReceiver.class);
        alarmIntent.putExtra("label", label);
        PendingIntent pendingIntent = PendingIntent.getBroadcast(
            ctx,
            1001,
            alarmIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );

        Intent showIntent = new Intent(ctx, MainActivity.class);
        PendingIntent showPending = PendingIntent.getActivity(
            ctx,
            1002,
            showIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );

        if (am != null) {
            AlarmManager.AlarmClockInfo info = new AlarmManager.AlarmClockInfo(triggerAtMs, showPending);
            am.setAlarmClock(info, pendingIntent);
            call.resolve();
        } else {
            call.reject("無法取得 AlarmManager");
        }
    }
}
```[cite: 11]

### 最後一步：修改 `MainActivity.java`
點開清單裡的 `MainActivity.java` 按鉛筆編輯，在 `onCreate` 裡加上 `registerPlugin(AlarmPlugin.class);` 後提交；完成後回到 **Actions** 等 `Build Android APK` 轉綠勾勾，再下載 `app-debug.apk` 安裝實測[cite: 11]。
