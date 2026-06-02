/// 鸿蒙平台主入口
/// Entry Ability

import UIAbility from '@ohos.app.ability.UIAbility';
import hilog from '@ohos.hilog';
import window from '@ohos.window';
import Want from '@ohos.app.ability.Want';
import AbilityConstant from '@ohos.app.ability.AbilityConstant';

export default class EntryAbility extends UIAbility {
    onCreate(want: Want, launchParam: AbilityConstant.LaunchParam): void {
        hilog.info(0x0000, 'TrademarkApp', 'Ability onCreate');
    }

    onDestroy(): void {
        hilog.info(0x0000, 'TrademarkApp', 'Ability onDestroy');
    }

    onWindowStageCreate(windowStage: window.WindowStage): void {
        // 设置主窗口
        hilog.info(0x0000, 'TrademarkApp', 'Ability onWindowStageCreate');

        // 设置UI内容
        windowStage.loadContent('pages/Index', (err, data) => {
            if (err.code) {
                hilog.error(0x0000, 'TrademarkApp', 'Failed to load content. Cause: %{public}s', 
                    JSON.stringify(err) ?? '');
                return;
            }
            hilog.info(0x0000, 'TrademarkApp', 'Succeeded in loading content. Data: %{public}s', 
                JSON.stringify(data) ?? '');
        });

        // 获取主窗口并设置全屏
        windowStage.getMainWindow((err, win) => {
            if (err.code) {
                hilog.error(0x0000, 'TrademarkApp', 'Failed to obtain the main window. Cause: %{public}s', 
                    JSON.stringify(err) ?? '');
                return;
            }
            
            // 设置窗口全屏
            win.setWindowLayoutFullScreen(true).then(() => {
                hilog.info(0x0000, 'TrademarkApp', 'Succeeded in setting window full screen');
            }).catch((err: Error) => {
                hilog.error(0x0000, 'TrademarkApp', 'Failed to set window full screen. Cause: %{public}s', 
                    err.message ?? '');
            });
            
            // 设置状态栏颜色
            win.setWindowSystemBarProperties({
                statusBarColor: '#4A90E2',
                statusBarContentColor: '#FFFFFF'
            }).then(() => {
                hilog.info(0x0000, 'TrademarkApp', 'Succeeded in setting system bar properties');
            }).catch((err: Error) => {
                hilog.error(0x0000, 'TrademarkApp', 'Failed to set system bar properties. Cause: %{public}s', 
                    err.message ?? '');
            });
        });
    }

    onWindowStageDestroy(): void {
        hilog.info(0x0000, 'TrademarkApp', 'Ability onWindowStageDestroy');
    }

    onForeground(): void {
        hilog.info(0x0000, 'TrademarkApp', 'Ability onForeground');
    }

    onBackground(): void {
        hilog.info(0x0000, 'TrademarkApp', 'Ability onBackground');
    }
}
