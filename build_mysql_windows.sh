#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
g++ -std=c++17 -O1 -D_WIN32_WINNT=0x0A00 -DNOMINMAX -DWIN32_LEAN_AND_MEAN -Wa,-mbig-obj -Ithird_party $(pkg-config --cflags libmariadb) src/*.cpp -o ../EduBridgeMySQL.exe $(pkg-config --libs libmariadb) -lws2_32
printf 'Built EduBridgeMySQL.exe\n'
