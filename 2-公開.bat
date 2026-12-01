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
echo  2?3分後に、次のURLに反映されます。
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