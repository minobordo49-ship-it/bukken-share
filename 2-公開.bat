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
echo [中止] まだ GitHub につながっていません。
echo        先に 1-初回設定.bat を実行してください。
pause
exit /b 1
:REPO_OK

echo ============================================================
echo  公開  変更を GitHub に送ります
echo ============================================================
echo.

git add -A
git diff --cached --quiet
if %errorlevel%==0 goto NO_CHANGE

git commit -m "update" >nul 2>&1
git push origin main
if not %errorlevel%==0 goto PUSH_NG

echo.
echo  送信しました。2分から3分で反映されます。
echo.
echo  https://minobordo49-ship-it.github.io/bukken-share/b-yk7ftbzbxtdq/matsusaka-otsu/
echo.
pause
exit /b 0

:NO_CHANGE
echo.
echo  変更はありませんでした。送るものがありません。
echo.
pause
exit /b 0

:PUSH_NG
echo.
echo [エラー] GitHub に送れませんでした。
echo         ログインを求められた画面で、きちんとログインしたか確認してください。
pause
exit /b 1