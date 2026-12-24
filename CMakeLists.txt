# EduBridge backend - CMake build (Windows / Linux / macOS)
#
#   cmake -S . -B build
#   cmake --build build --config Release
#
cmake_minimum_required(VERSION 3.14)
project(EduBridge CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
if(NOT CMAKE_BUILD_TYPE)
  set(CMAKE_BUILD_TYPE Release)
endif()

file(GLOB SOURCES ${CMAKE_CURRENT_SOURCE_DIR}/src/*.cpp)
add_executable(EduBridge ${SOURCES})
target_include_directories(EduBridge PRIVATE ${CMAKE_CURRENT_SOURCE_DIR}/third_party)

find_package(Threads REQUIRED)
find_package(PkgConfig REQUIRED)
pkg_check_modules(MARIADB REQUIRED IMPORTED_TARGET libmariadb)
target_link_libraries(EduBridge PRIVATE Threads::Threads PkgConfig::MARIADB)

if(WIN32)
  target_link_libraries(EduBridge PRIVATE ws2_32)
  target_compile_definitions(EduBridge PRIVATE _WIN32_WINNT=0x0A00 NOMINMAX WIN32_LEAN_AND_MEAN)
  if(MSVC)
    target_compile_options(EduBridge PRIVATE /utf-8 /bigobj /EHsc)
  else()
    target_compile_options(EduBridge PRIVATE -Wa,-mbig-obj)
    # MySQL client uses dynamic linking.
  endif()
endif()

# Put the executable in the project root (next to the frontend folder)
set_target_properties(EduBridge PROPERTIES
  RUNTIME_OUTPUT_DIRECTORY ${CMAKE_CURRENT_SOURCE_DIR}/..
  RUNTIME_OUTPUT_DIRECTORY_RELEASE ${CMAKE_CURRENT_SOURCE_DIR}/..
  RUNTIME_OUTPUT_DIRECTORY_DEBUG ${CMAKE_CURRENT_SOURCE_DIR}/..)
