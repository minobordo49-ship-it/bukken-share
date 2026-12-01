@echo off
rem ---------------------------------------------------------------
rem  このファイルは Shift-JIS(cp932) で保存されています。
rem ---------------------------------------------------------------
setlocal
cd /d "%~dp0"

where git >nul 2>&1
if %errorlevel%==0 goto GIT_OK
echo.
echo [エラー] Git が見つかりません。
pause
exit /b 1
:GIT_OK

if exist ".git" goto REPO_OK
echo.
echo [中止] GitHub につながっていません。担当者に連絡してください。
pause
exit /b 1
:REPO_OK

echo ============================================================
echo  GitHub に送ります
echo ------------------------------------------------------------
echo  ログイン画面やブラウザが開いたら、GitHub にログインしてください。
echo  (最初の1回だけです)
echo ============================================================
echo.

git add -A
git diff --cached --quiet
if %errorlevel%==0 goto PUSH
git commit -m "update" >nul 2>&1

:PUSH
git push -u origin main
if not %errorlevel%==0 goto PUSH_NG

echo.
echo ============================================================
echo  送信しました。
echo ------------------------------------------------------------
echo  このあと GitHub の画面で、1つだけ設定が必要です。
echo.
echo   1. https://github.com/minobordo49-ship-it/bukken-share を開く
echo   2. 上のほうにある Settings を開く
echo   3. 左メニューの Pages を開く
echo   4. Build and deployment の Source を GitHub Actions にする
echo.
echo  2分から3分後に、次のURLで見られるようになります。
echo.
echo  https://minobordo49-ship-it.github.io/bukken-share/b-yk7ftbzbxtdq/matsusaka-otsu/
echo ============================================================
echo.
pause
exit /b 0

:PUSH_NG
echo.
echo [エラー] GitHub に送れませんでした。
echo         ログインを求められた画面で、きちんとログインしたか確認してください。
echo         もう一度このファイルをダブルクリックすれば、やり直せます。
pause
exit /b 1