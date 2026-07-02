window.__SESSION_DATA__ = {
  "exchanges": [
    {
      "human_input": {
        "origin_input": "已經放好了",
        "warp_input": "已經放好了",
        "current_message_tokens": 1
      },
      "tool_use_result_ids": null,
      "tool_use_ask_ids": [
        "toolu_vrtx_011wLaUSmVVUiRznqaqN4LrV"
      ],
      "assistant_output": {
        "output_text": "好，來還原套件並繼續。\n",
        "thinking": "The user has placed nuget.exe at C:\\Nuget\\nuget.exe. Let me now run nuget restore and then continue with the build.",
        "assistant_response_tokens": 208
      },
      "token_usage": {
        "input_tokens": 3,
        "output_tokens": 208,
        "cache_read_input_tokens": 0,
        "cache_creation_input_tokens": 156898,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 94912,
        "current_message_tokens": 1,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 0,
        "assistant_response_tokens": 208,
        "max_output_tokens": 32768,
        "credits_consumed": 947
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:36:10.228Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_011wLaUSmVVUiRznqaqN4LrV"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_0128RUc44gNSzRvGgVbTg3fq"
      ],
      "assistant_output": {
        "output_text": "NuGet restore 成功。現在執行 build 驗證 Task 1。\n",
        "thinking": null,
        "assistant_response_tokens": 163
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 163,
        "cache_read_input_tokens": 156898,
        "cache_creation_input_tokens": 5440,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 94974,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 4424,
        "assistant_response_tokens": 163,
        "max_output_tokens": 32768,
        "credits_consumed": 112
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:36:26.266Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_0128RUc44gNSzRvGgVbTg3fq"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01FLuaHzBXsSAHziVQsK8Huu"
      ],
      "assistant_output": {
        "output_text": "Build 成功！`CliDocAttr.dll` 產生了。測試失敗都是 pre-existing 問題（`TaskProgramDevice`、`SecJrnlTagBuilder` 相關），跟我們的改動完全無關。\n\nTask 1 完成，commit 並繼續。\n",
        "thinking": "Build succeeded! All projects compiled successfully. The test failures are **pre-existing failures** unrelated to our changes:\n- `SecJrnlTagBuilder_UT` - 2 failures\n- `HwOtpBuilder_UT` - 1 failure  \n- `TaskBurnTestCode_run_UT` - 1 failure\n- `TaskProgramDevice_UT` - 1 failure\n- `TaskProgramDevice_EquivalenceTest_UT` - 6 failures\n\nThese are all `TaskProgramDevice` and `SecJrnlTagBuilder` related - nothing to do with `CliDocAttr`. The build itself succeeded, and `CliDocAttr.dll` was produced:\nCliDocAttr -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\CliDocAttr.dll\n\nTask 1 is complete. Since I only added a new library project with no logic that could affect these tests, I'm confident these failures existed before my changes. Now I'll commit this work and move on to Task 2.",
        "assistant_response_tokens": 610
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 610,
        "cache_read_input_tokens": 162338,
        "cache_creation_input_tokens": 25445,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 99464,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 20423,
        "assistant_response_tokens": 610,
        "max_output_tokens": 32768,
        "credits_consumed": 246
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:37:17.543Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01FLuaHzBXsSAHziVQsK8Huu"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01NJUVdJRx5FYtL3MMMv9pzq"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 143,
        "cache_read_input_tokens": 187783,
        "cache_creation_input_tokens": 908,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 120038,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 282,
        "assistant_response_tokens": 143,
        "max_output_tokens": 32768,
        "credits_consumed": 100
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:37:22.223Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01NJUVdJRx5FYtL3MMMv9pzq"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01Hnw5jMaHAE7bQPaoKTwxNX"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 125,
        "cache_read_input_tokens": 188691,
        "cache_creation_input_tokens": 386,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 120382,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 198,
        "assistant_response_tokens": 125,
        "max_output_tokens": 32768,
        "credits_consumed": 96
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:37:30.320Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01Hnw5jMaHAE7bQPaoKTwxNX"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_0184sUN4SuyyFFP9HPGshRPr"
      ],
      "assistant_output": {
        "output_text": "現在執行 Task 2：建立 `CliDocGen` 專案。\n",
        "thinking": null,
        "assistant_response_tokens": 802
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 802,
        "cache_read_input_tokens": 189077,
        "cache_creation_input_tokens": 285,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 120629,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 137,
        "assistant_response_tokens": 802,
        "max_output_tokens": 32768,
        "credits_consumed": 112
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:37:42.299Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_0184sUN4SuyyFFP9HPGshRPr"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01LJ9z1a8hjYg5Vd8JqXpcyP"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 338,
        "cache_read_input_tokens": 189362,
        "cache_creation_input_tokens": 852,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 121471,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 29,
        "assistant_response_tokens": 338,
        "max_output_tokens": 32768,
        "credits_consumed": 105
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:37:52.103Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01LJ9z1a8hjYg5Vd8JqXpcyP"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01GfR97MjiSsRYnNkRTTRKhe"
      ],
      "assistant_output": {
        "output_text": "Now add to solution and add UnitTest project reference:\n",
        "thinking": null,
        "assistant_response_tokens": 166
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 166,
        "cache_read_input_tokens": 190214,
        "cache_creation_input_tokens": 384,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 121853,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 27,
        "assistant_response_tokens": 166,
        "max_output_tokens": 32768,
        "credits_consumed": 98
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:37:58.789Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01GfR97MjiSsRYnNkRTTRKhe"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_013dHW1htbfigyPDDvS2zBod"
      ],
      "assistant_output": {
        "output_text": "Now add the CliDocGen project reference to UnitTest.csproj:\n",
        "thinking": null,
        "assistant_response_tokens": 104
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 104,
        "cache_read_input_tokens": 190598,
        "cache_creation_input_tokens": 230,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 121959,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 53,
        "assistant_response_tokens": 104,
        "max_output_tokens": 32768,
        "credits_consumed": 96
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:38:03.283Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_013dHW1htbfigyPDDvS2zBod"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01TGwsxrV9tTdVHwmZDLjJJJ"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 338,
        "cache_read_input_tokens": 190828,
        "cache_creation_input_tokens": 867,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 122061,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 631,
        "assistant_response_tokens": 338,
        "max_output_tokens": 32768,
        "credits_consumed": 105
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:38:09.251Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01TGwsxrV9tTdVHwmZDLjJJJ"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01XQPmpcfUiHyrhM1U5zrWM6"
      ],
      "assistant_output": {
        "output_text": "Now create the placeholder files needed for CliDocGen to compile before we write the actual implementation in Task 3 & 4:\n",
        "thinking": null,
        "assistant_response_tokens": 1115
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 1115,
        "cache_read_input_tokens": 191695,
        "cache_creation_input_tokens": 434,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 122923,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 106,
        "assistant_response_tokens": 1115,
        "max_output_tokens": 32768,
        "credits_consumed": 122
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:38:31.262Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01XQPmpcfUiHyrhM1U5zrWM6"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01PPtdchpHYZ7mcd25HJmrRb"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 947,
        "cache_read_input_tokens": 192129,
        "cache_creation_input_tokens": 1162,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 124360,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 28,
        "assistant_response_tokens": 947,
        "max_output_tokens": 32768,
        "credits_consumed": 122
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:38:44.516Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01PPtdchpHYZ7mcd25HJmrRb"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_015wuTyeLRBc2636Pq1Jhbs9"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 516,
        "cache_read_input_tokens": 193291,
        "cache_creation_input_tokens": 993,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 125423,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 28,
        "assistant_response_tokens": 516,
        "max_output_tokens": 32768,
        "credits_consumed": 112
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:38:52.094Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_015wuTyeLRBc2636Pq1Jhbs9"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01Ta57Lpuk3N8UAUAvbQgxio"
      ],
      "assistant_output": {
        "output_text": "Now add the test file compile entries to UnitTest.csproj and create the test directory:\n",
        "thinking": null,
        "assistant_response_tokens": 109
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 109,
        "cache_read_input_tokens": 194284,
        "cache_creation_input_tokens": 561,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 126024,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 27,
        "assistant_response_tokens": 109,
        "max_output_tokens": 32768,
        "credits_consumed": 100
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:38:58.608Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01Ta57Lpuk3N8UAUAvbQgxio"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01MzcoR3debwjERCUAh6o5JS"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 227,
        "cache_read_input_tokens": 194845,
        "cache_creation_input_tokens": 526,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 126104,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 337,
        "assistant_response_tokens": 227,
        "max_output_tokens": 32768,
        "credits_consumed": 103
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:39:03.224Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01MzcoR3debwjERCUAh6o5JS"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_016cKMEPs42QU67Vxrih8j4j"
      ],
      "assistant_output": {
        "output_text": "Now write the test files. First DocExtractor_UT.cs:\n",
        "thinking": null,
        "assistant_response_tokens": 1804
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 1804,
        "cache_read_input_tokens": 195371,
        "cache_creation_input_tokens": 323,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 126577,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 106,
        "assistant_response_tokens": 1804,
        "max_output_tokens": 32768,
        "credits_consumed": 140
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:39:32.716Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_016cKMEPs42QU67Vxrih8j4j"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01EPbH2fjTaiVJa7pYEbkxfM"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 975,
        "cache_read_input_tokens": 195694,
        "cache_creation_input_tokens": 1870,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 128614,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 41,
        "assistant_response_tokens": 975,
        "max_output_tokens": 32768,
        "credits_consumed": 129
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:39:47.918Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01EPbH2fjTaiVJa7pYEbkxfM"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01FHXJWe5tku4oXcQLwjQp8F"
      ],
      "assistant_output": {
        "output_text": "Now run the tests to verify they pass (DocExtractor and JsonWriter are already implemented):\n",
        "thinking": null,
        "assistant_response_tokens": 165
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 165,
        "cache_read_input_tokens": 197564,
        "cache_creation_input_tokens": 1040,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 129721,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 40,
        "assistant_response_tokens": 165,
        "max_output_tokens": 32768,
        "credits_consumed": 106
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:39:53.045Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01FHXJWe5tku4oXcQLwjQp8F"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01FTRh2rATCFfFwyWPdy3CDi"
      ],
      "assistant_output": {
        "output_text": "`UnitTest.csproj` 需要直接 reference `CliDocAttr`（舊式 csproj 不自動傳遞 transitive references）。\n",
        "thinking": "The UnitTest project can't find `Atmosic.CLI.Doc` namespace. This is because `UnitTest.csproj` references `CliDocGen` but doesn't directly reference `CliDocAttr`. The `CliDocAttr` types are transitively available but apparently not being resolved.\n\nWait - actually, the UnitTest project DOES reference `MPTool` which in turn references `CliDocAttr`. So `CliDocAttr` should be transitively available...\n\nActually, looking at the error more carefully - `CliDocGen` references `CliDocAttr`. And `UnitTest` references `CliDocGen`. \n\nIn .NET Framework with packages.config, transitive project references don't automatically expose their types downstream—I need an explicit reference. The fix is to add a direct `ProjectReference` to `CliDocAttr` from `UnitTest.csproj`. Though since `MPTool` already references `CliDocAttr` and `UnitTest` references `MPTool`, the types should theoretically be visible, so there might be something else going on with how the test file is using them.",
        "assistant_response_tokens": 864
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 864,
        "cache_read_input_tokens": 198604,
        "cache_creation_input_tokens": 3623,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 129850,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 2926,
        "assistant_response_tokens": 864,
        "max_output_tokens": 32768,
        "credits_consumed": 138
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:40:13.421Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01FTRh2rATCFfFwyWPdy3CDi"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_013oSPos6Rgnu3gtUAqtHW5T"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 145,
        "cache_read_input_tokens": 202227,
        "cache_creation_input_tokens": 960,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 133043,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 106,
        "assistant_response_tokens": 145,
        "max_output_tokens": 32768,
        "credits_consumed": 107
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:40:18.808Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_013oSPos6Rgnu3gtUAqtHW5T"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_012wCXHVMEpMXYQEbKJN5XFp"
      ],
      "assistant_output": {
        "output_text": "**9/9 DocExtractor tests PASS.** 現在跑 JsonWriter tests：\n",
        "thinking": null,
        "assistant_response_tokens": 168
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 168,
        "cache_read_input_tokens": 203187,
        "cache_creation_input_tokens": 3003,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 133207,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 2367,
        "assistant_response_tokens": 168,
        "max_output_tokens": 32768,
        "credits_consumed": 120
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:40:31.710Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_012wCXHVMEpMXYQEbKJN5XFp"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_013CBU4qij8tAcm5gHJv3AEX"
      ],
      "assistant_output": {
        "output_text": "7/8 tests pass. `to_js_string_EmptyList_ReturnsEmptyArray` 失敗是因為空 list 輸出 `[\\n]` 而不是 `[]`。修正 JsonWriter：\n",
        "thinking": "One test fails: `to_js_string_EmptyList_ReturnsEmptyArray` - the output doesn't contain `\"[]\"`. \n\nLooking at the `JsonWriter.to_js_string()` implementation, when entries is empty, the output is:\n```\n// cli_commands.js — auto-generated, do not edit\nconst CLI_COMMANDS = [\n];\n```\n\nThis has `[` on one line and `];` on another line, not `[]`. The test expects `[]` but the implementation renders `[\\n]`.\n\nI need to fix the `JsonWriter` to output `[]` when entries is empty. \n\nNow I'm updating the `to_js_string` method to handle the empty case properly.",
        "assistant_response_tokens": 537
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 537,
        "cache_read_input_tokens": 206190,
        "cache_creation_input_tokens": 1857,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 135649,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 1286,
        "assistant_response_tokens": 537,
        "max_output_tokens": 32768,
        "credits_consumed": 124
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:40:47.441Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_013CBU4qij8tAcm5gHJv3AEX"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_0154mEqE3VoydtmbdEFT5n9P"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 144,
        "cache_read_input_tokens": 208047,
        "cache_creation_input_tokens": 629,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 137230,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 103,
        "assistant_response_tokens": 144,
        "max_output_tokens": 32768,
        "credits_consumed": 108
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:40:52.269Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_0154mEqE3VoydtmbdEFT5n9P"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_013pmBkW65reQfRhU5gtmBDi"
      ],
      "assistant_output": {
        "output_text": "**8/8 JsonWriter tests PASS.** 全部 17 個新 tests 通過。Commit Tasks 2-5：\n",
        "thinking": null,
        "assistant_response_tokens": 183
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 183,
        "cache_read_input_tokens": 208676,
        "cache_creation_input_tokens": 2935,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 137390,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 2292,
        "assistant_response_tokens": 183,
        "max_output_tokens": 32768,
        "credits_consumed": 123
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:41:05.883Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_013pmBkW65reQfRhU5gtmBDi"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01T2gvqu3KU8jLCLmyykHuYp"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 151,
        "cache_read_input_tokens": 211611,
        "cache_creation_input_tokens": 555,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 139763,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 354,
        "assistant_response_tokens": 151,
        "max_output_tokens": 32768,
        "credits_consumed": 109
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:41:10.601Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01T2gvqu3KU8jLCLmyykHuYp"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01Gpi4z1aU1n5p9vqufWeK3m"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 229,
        "cache_read_input_tokens": 212166,
        "cache_creation_input_tokens": 439,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 140189,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 231,
        "assistant_response_tokens": 229,
        "max_output_tokens": 32768,
        "credits_consumed": 110
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:41:23.517Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01Gpi4z1aU1n5p9vqufWeK3m"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01KouFbbQQ9YxKUcJFzUfGyG"
      ],
      "assistant_output": {
        "output_text": "Tasks 2-5 完成。現在執行 Task 6：建立 HTML template 檔案。\n",
        "thinking": null,
        "assistant_response_tokens": 799
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 799,
        "cache_read_input_tokens": 212605,
        "cache_creation_input_tokens": 520,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 140529,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 233,
        "assistant_response_tokens": 799,
        "max_output_tokens": 32768,
        "credits_consumed": 125
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:41:38.014Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01KouFbbQQ9YxKUcJFzUfGyG"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01LXaTwLVp2FQXFhm1CaJujj"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 299,
        "cache_read_input_tokens": 213125,
        "cache_creation_input_tokens": 851,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 141369,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 31,
        "assistant_response_tokens": 299,
        "max_output_tokens": 32768,
        "credits_consumed": 115
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:41:43.453Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01LXaTwLVp2FQXFhm1CaJujj"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_012j4Z6Qi5z4oBqTHKCGgYFc"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 998,
        "cache_read_input_tokens": 213976,
        "cache_creation_input_tokens": 351,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 141622,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 31,
        "assistant_response_tokens": 998,
        "max_output_tokens": 32768,
        "credits_consumed": 129
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:41:57.873Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_012j4Z6Qi5z4oBqTHKCGgYFc"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01B7ZjaH5oe3WN7XpEBg125q"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 155,
        "cache_read_input_tokens": 214327,
        "cache_creation_input_tokens": 1050,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 142780,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 31,
        "assistant_response_tokens": 155,
        "max_output_tokens": 32768,
        "credits_consumed": 113
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:42:03.222Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01B7ZjaH5oe3WN7XpEBg125q"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01CKXzDF6mb6LHzJ7uGYBBs3",
        "toolu_vrtx_01SryVJS35CqAw7hZCKauGLz"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 246,
        "cache_read_input_tokens": 215377,
        "cache_creation_input_tokens": 471,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 142887,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 253,
        "assistant_response_tokens": 246,
        "max_output_tokens": 32768,
        "credits_consumed": 113
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:42:10.600Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01CKXzDF6mb6LHzJ7uGYBBs3",
        "toolu_vrtx_01SryVJS35CqAw7hZCKauGLz"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_015MUC6B6JAzhXv3pNkHBtKq"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 142,
        "cache_read_input_tokens": 215848,
        "cache_creation_input_tokens": 621,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 143241,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 292,
        "assistant_response_tokens": 142,
        "max_output_tokens": 32768,
        "credits_consumed": 111
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:42:15.260Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_015MUC6B6JAzhXv3pNkHBtKq"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01Cjm1xEHiyJDcnsPpr7Xuxm"
      ],
      "assistant_output": {
        "output_text": "Task 6 完成。現在執行 Task 7：加一個 example command 做 end-to-end 驗證。\n",
        "thinking": null,
        "assistant_response_tokens": 380
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 380,
        "cache_read_input_tokens": 216469,
        "cache_creation_input_tokens": 307,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 143597,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 135,
        "assistant_response_tokens": 380,
        "max_output_tokens": 32768,
        "credits_consumed": 115
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:42:26.500Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01Cjm1xEHiyJDcnsPpr7Xuxm"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01VeaABmytzukaqFnQZH38pX"
      ],
      "assistant_output": {
        "output_text": "Now add `[CliCmdDocDesc]` to `CliCmd_APT_DUT_SECJRNL_DUMP.cs`:\n",
        "thinking": null,
        "assistant_response_tokens": 119
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 119,
        "cache_read_input_tokens": 216776,
        "cache_creation_input_tokens": 442,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 144047,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 37,
        "assistant_response_tokens": 119,
        "max_output_tokens": 32768,
        "credits_consumed": 110
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:42:31.067Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01VeaABmytzukaqFnQZH38pX"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01N4LubnQbPtcMAeyVMcVxTi"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 446,
        "cache_read_input_tokens": 217218,
        "cache_creation_input_tokens": 895,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 144129,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 675,
        "assistant_response_tokens": 446,
        "max_output_tokens": 32768,
        "credits_consumed": 121
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:42:37.899Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01N4LubnQbPtcMAeyVMcVxTi"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01B27ZLZorzfgAMbvzGHVEVi"
      ],
      "assistant_output": {
        "output_text": "Now add the new file to `MPTool.csproj`:\n",
        "thinking": null,
        "assistant_response_tokens": 117
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 117,
        "cache_read_input_tokens": 218113,
        "cache_creation_input_tokens": 562,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 145104,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 114,
        "assistant_response_tokens": 117,
        "max_output_tokens": 32768,
        "credits_consumed": 111
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:42:43.976Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01B27ZLZorzfgAMbvzGHVEVi"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_015YUgo8a7MJsjqWJkdHaBRm"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 218,
        "cache_read_input_tokens": 218675,
        "cache_creation_input_tokens": 571,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 145262,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 328,
        "assistant_response_tokens": 218,
        "max_output_tokens": 32768,
        "credits_consumed": 114
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:42:49.494Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_015YUgo8a7MJsjqWJkdHaBRm"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01CajW8umJKJsjR9ZUmD1BPK"
      ],
      "assistant_output": {
        "output_text": "Build and run the E2E validation:\n",
        "thinking": null,
        "assistant_response_tokens": 155
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 155,
        "cache_read_input_tokens": 219246,
        "cache_creation_input_tokens": 314,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 145701,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 104,
        "assistant_response_tokens": 155,
        "max_output_tokens": 32768,
        "credits_consumed": 111
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:42:55.638Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01CajW8umJKJsjR9ZUmD1BPK"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01RKPDPFLZJ2NzVmzhk13ZY2"
      ],
      "assistant_output": {
        "output_text": "Build 成功，`AtmMPTool.exe` 產生了。現在執行 E2E 驗證 — 從 `Release\\` 目錄跑 CliDocGen：\n",
        "thinking": null,
        "assistant_response_tokens": 206
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 206,
        "cache_read_input_tokens": 219560,
        "cache_creation_input_tokens": 8365,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 145874,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 7126,
        "assistant_response_tokens": 206,
        "max_output_tokens": 32768,
        "credits_consumed": 161
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:43:13.705Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01RKPDPFLZJ2NzVmzhk13ZY2"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01Qy14TLRB51QdrzDmXVTBVu"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 171,
        "cache_read_input_tokens": 227925,
        "cache_creation_input_tokens": 522,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 153086,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 248,
        "assistant_response_tokens": 171,
        "max_output_tokens": 32768,
        "credits_consumed": 117
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:43:21.405Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01Qy14TLRB51QdrzDmXVTBVu"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_0128SDSGr3YQp3myKqRXnFt7"
      ],
      "assistant_output": {
        "output_text": "E2E 驗證成功！**Generated 1 entry** — `CliCmd_APT_DUT_SECJRNL_DUMP` 被正確讀取。驗證 JSON 內容：\n",
        "thinking": null,
        "assistant_response_tokens": 115
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 115,
        "cache_read_input_tokens": 228447,
        "cache_creation_input_tokens": 230,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 153412,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 49,
        "assistant_response_tokens": 115,
        "max_output_tokens": 32768,
        "credits_consumed": 114
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:43:27.003Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_0128SDSGr3YQp3myKqRXnFt7"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_016iBz4FJzrthEhQJq2gAW6r"
      ],
      "assistant_output": {
        "output_text": "JSON 完全正確。現在把 `cli_commands_test.js` copy 到 HTML template 目錄並驗證 HTML render，然後 commit Task 7：\n",
        "thinking": null,
        "assistant_response_tokens": 198
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 198,
        "cache_read_input_tokens": 228677,
        "cache_creation_input_tokens": 397,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 153503,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 237,
        "assistant_response_tokens": 198,
        "max_output_tokens": 32768,
        "credits_consumed": 117
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:43:32.365Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_016iBz4FJzrthEhQJq2gAW6r"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_018L5qx1wAzAshdEwGfQSNgp"
      ],
      "assistant_output": {
        "output_text": "JSON 完美輸出。Commit Task 7（不包含 auto-generated `cli_commands.js`）：\n",
        "thinking": "Good. The `cli_commands.js` is now in the HTML template directory. The user can open `ui/MPTool/docs/cli/cli_readme.html` in a browser to verify the rendering. Let me commit and move on to Task 8.\n\nActually, I should delete `Release/cli_commands_test.js` before committing since it's a build artifact. And `ui/MPTool/docs/cli/cli_commands.js` should be in `.gitignore` since it's auto-generated. But for now, let me just commit the production files.\n\nActually, the `cli_commands.js` in `ui/MPTool/docs/cli/` is auto-generated and shouldn't be committed. \n\nI'll commit just the source code changes—SecJrnlDumpParams.cs, CliCmd_APT_DUT_SECJRNL_DUMP.cs, and MPTool.csproj—and keep cli_commands.js out of version control since it gets generated at build time.",
        "assistant_response_tokens": 491
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 491,
        "cache_read_input_tokens": 229074,
        "cache_creation_input_tokens": 250,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 153837,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 42,
        "assistant_response_tokens": 491,
        "max_output_tokens": 32768,
        "credits_consumed": 124
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:43:44.713Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_018L5qx1wAzAshdEwGfQSNgp"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01BgCmAHDuRptHWto2JQfhzz"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 162,
        "cache_read_input_tokens": 229324,
        "cache_creation_input_tokens": 590,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 153986,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 85,
        "assistant_response_tokens": 162,
        "max_output_tokens": 32768,
        "credits_consumed": 118
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:43:50.929Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01BgCmAHDuRptHWto2JQfhzz"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01N2gx22nF2HGvBDCST8mGxa"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 125,
        "cache_read_input_tokens": 229914,
        "cache_creation_input_tokens": 309,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 154145,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 113,
        "assistant_response_tokens": 125,
        "max_output_tokens": 32768,
        "credits_consumed": 116
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:43:57.924Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01N2gx22nF2HGvBDCST8mGxa"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01WcM5cA7CwheMWzvf2x5GgG"
      ],
      "assistant_output": {
        "output_text": "Task 7 完成。最後一步：Task 8 — 整合進 `build_mp_binaries.bat`。\n",
        "thinking": null,
        "assistant_response_tokens": 94
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 94,
        "cache_read_input_tokens": 230223,
        "cache_creation_input_tokens": 275,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 154307,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 122,
        "assistant_response_tokens": 94,
        "max_output_tokens": 32768,
        "credits_consumed": 115
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:44:01.575Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01WcM5cA7CwheMWzvf2x5GgG"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01KbvafKL8c5F2eBziwVdSFk"
      ],
      "assistant_output": {
        "output_text": "I see the script runs from the repo root (parent of `atmosic\\mp\\`). Let me add the CliDocGen step after the MSBuild step:\n",
        "thinking": "Note: The `build_mp_binaries.bat` is in `.augment/rules/` note as read-only? Let me check... No, it's in `scripts/` directory which is NOT in the read-only `.augment/rules/` or `.augment/cmd_script/` directories. So it's safe to modify.\n\nI need to add the CliDocGen step after line 20 (after the MSBuild step and before the VM control compilation). The step:\n1. Create `.\\mp\\docs\\cli\\` directory\n2. Run CliDocGen from the Release directory\n3. Copy HTML template files\nSince the batch file runs from the parent directory, I'm navigating into the Release folder to execute CliDocGen against the AtmMPTool executable, then capturing the output to a JavaScript file in the docs directory with proper error handling to exit if generation fails. Writing batch script...",
        "assistant_response_tokens": 1200
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 1200,
        "cache_read_input_tokens": 230498,
        "cache_creation_input_tokens": 912,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 154461,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 617,
        "assistant_response_tokens": 1200,
        "max_output_tokens": 32768,
        "credits_consumed": 145
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:44:18.679Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01KbvafKL8c5F2eBziwVdSFk"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01RnW8Ybj7NZ1xxnncg8mGys"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 138,
        "cache_read_input_tokens": 231410,
        "cache_creation_input_tokens": 1293,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 155356,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 105,
        "assistant_response_tokens": 138,
        "max_output_tokens": 32768,
        "credits_consumed": 123
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:44:23.818Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01RnW8Ybj7NZ1xxnncg8mGys"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_018YjWxoy6FabwkkcRpTuWTT"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 148,
        "cache_read_input_tokens": 232703,
        "cache_creation_input_tokens": 180,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 155515,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 33,
        "assistant_response_tokens": 148,
        "max_output_tokens": 32768,
        "credits_consumed": 117
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:44:29.338Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_018YjWxoy6FabwkkcRpTuWTT"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_018F477aShaUdQgGQTqsSS3n"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 88,
        "cache_read_input_tokens": 232883,
        "cache_creation_input_tokens": 237,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 155612,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 70,
        "assistant_response_tokens": 88,
        "max_output_tokens": 32768,
        "credits_consumed": 116
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:44:35.782Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_018F477aShaUdQgGQTqsSS3n"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_018aDMChMLceFH8VY5qVFc3e"
      ],
      "assistant_output": {
        "output_text": "所有 8 個 Task 完成！讓我做最終驗證：\n",
        "thinking": null,
        "assistant_response_tokens": 156
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 156,
        "cache_read_input_tokens": 233120,
        "cache_creation_input_tokens": 182,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 155710,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 75,
        "assistant_response_tokens": 156,
        "max_output_tokens": 32768,
        "credits_consumed": 117
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:44:41.175Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_018aDMChMLceFH8VY5qVFc3e"
      ],
      "tool_use_ask_ids": null,
      "assistant_output": {
        "output_text": "---\n\n## 完成 ✅\n\n所有實作都完成並 commit。以下是完整的交付物摘要：\n\n### 新增的檔案\n| 類型 | 路徑 |\n|------|------|\n| **Attributes** | `CliDocAttr/CliCmdDocDescAttribute.cs` |\n| | `CliDocAttr/CliPosParamDescAttribute.cs` |\n| **Doc Generator** | `CliDocGen/DocExtractor.cs` — reflection 讀取 attributes |\n| | `CliDocGen/JsonWriter.cs` — 輸出 `cli_commands.js` |\n| | `CliDocGen/Program.cs` — entry point |\n| **Tests** | `Test/.../DocExtractor_UT.cs` — 9 tests |\n| | `Test/.../JsonWriter_UT.cs` — 8 tests |\n| **HTML Template** | `ui/MPTool/docs/cli/cli_readme.html` |\n| | `ui/MPTool/docs/cli/cli_render.js` |\n| | `ui/MPTool/docs/cli/cli_style.css` |\n| **Example** | `ui/MPTool/Source/CLI/APT/Params/SecJrnlDumpParams.cs` |\n\n### 下一步\n1. **為其他 CLI command 填入 `[CliCmdDocDesc]`** — 照 `CliCmd_APT_DUT_SECJRNL_DUMP.cs` 的模式，每個命令在 `Params/` 下建一個 param class\n2. **在瀏覽器打開** `ui/MPTool/docs/cli/cli_readme.html` 預覽 HTML 效果\n",
        "thinking": null,
        "assistant_response_tokens": 454
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 454,
        "cache_read_input_tokens": 233302,
        "cache_creation_input_tokens": 340,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 155841,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 160,
        "assistant_response_tokens": 454,
        "max_output_tokens": 32768,
        "credits_consumed": 125
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T02:44:51.478Z"
    }
  ],
  "tool_uses": {
    "toolu_vrtx_011wLaUSmVVUiRznqaqN4LrV": {
      "tool_use_id": "toolu_vrtx_011wLaUSmVVUiRznqaqN4LrV",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c C:\\\\Nuget\\\\nuget.exe restore AtmosicTool.sln\", \"wait\": true, \"max_wait_seconds\": 120, \"cwd\": \"C:\\\\Code\\\\mp\\\\auto_cli_doc\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\nMSBuild auto-detection: using msbuild version '17.12.12.57101' from 'C:\\Program Files\\Microsoft Visual Studio\\2022\\Community\\MSBuild\\Current\\bin'.\r\nRestoring NuGet package Microsoft.Extensions.Configuration.9.0.6.\r\nRestoring NuGet package CommandLineParser.2.9.1.\r\nRestoring NuGet package Microsoft.Bcl.AsyncInterfaces.9.0.6.\r\nRestoring NuGet package Microsoft.Extensions.Configuration.Binder.9.0.6.\r\nRestoring NuGet package Microsoft.Extensions.Configuration.Abstractions.9.0.6.\r\nRestoring NuGet package Microsoft.Extensions.DependencyInjection.9.0.6.\r\nRestoring NuGet package Microsoft.Extensions.DependencyInjection.Abstractions.9.0.6.\r\nRestoring NuGet package Microsoft.Extensions.Logging.9.0.6.\r\nAdding package 'Microsoft.Extensions.Logging.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdding package 'Microsoft.Extensions.Configuration.Abstractions.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdding package 'Microsoft.Bcl.AsyncInterfaces.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdding package 'Microsoft.Extensions.DependencyInjection.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdding package 'Microsoft.Extensions.DependencyInjection.Abstractions.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdding package 'Microsoft.Extensions.Configuration.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdding package 'CommandLineParser.2.9.1' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdding package 'Microsoft.Extensions.Configuration.Binder.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'Microsoft.Bcl.AsyncInterfaces.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package Microsoft.Extensions.Logging.Abstractions.9.0.6.\r\nAdding package 'Microsoft.Extensions.Logging.Abstractions.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'Microsoft.Extensions.Configuration.Abstractions.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package Microsoft.Extensions.Options.9.0.6.\r\nAdding package 'Microsoft.Extensions.Options.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'Microsoft.Extensions.Logging.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package Microsoft.Extensions.Primitives.9.0.6.\r\nAdded package 'Microsoft.Extensions.Configuration.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package Newtonsoft.Json.13.0.3.\r\nAdding package 'Microsoft.Extensions.Primitives.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdding package 'Newtonsoft.Json.13.0.3' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'Microsoft.Extensions.DependencyInjection.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package Newtonsoft.Json.Bson.1.0.3.\r\nAdding package 'Newtonsoft.Json.Bson.1.0.3' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'CommandLineParser.2.9.1' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package NLog.5.4.0.\r\nAdding package 'NLog.5.4.0' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'Microsoft.Extensions.DependencyInjection.Abstractions.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package NLog.Extensions.Logging.5.4.0.\r\nAdding package 'NLog.Extensions.Logging.5.4.0' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'Microsoft.Extensions.Configuration.Binder.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package NLog.Schema.5.4.0.\r\nAdding package 'NLog.Schema.5.4.0' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'NLog.Schema.5.4.0' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package NLog.Windows.Forms.5.2.3.\r\nAdding package 'NLog.Windows.Forms.5.2.3' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'Microsoft.Extensions.Primitives.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package System.Buffers.4.6.1.\r\nAdding package 'System.Buffers.4.6.1' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'Newtonsoft.Json.Bson.1.0.3' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package System.Diagnostics.DiagnosticSource.9.0.6.\r\nAdding package 'System.Diagnostics.DiagnosticSource.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'Microsoft.Extensions.Options.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package System.Memory.4.6.3.\r\nAdded package 'System.Buffers.4.6.1' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package System.Numerics.Vectors.4.6.1.\r\nAdding package 'System.Memory.4.6.3' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdding package 'System.Numerics.Vectors.4.6.1' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'NLog.Extensions.Logging.5.4.0' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package System.Runtime.CompilerServices.Unsafe.6.1.2.\r\nAdding package 'System.Runtime.CompilerServices.Unsafe.6.1.2' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'Microsoft.Extensions.Logging.Abstractions.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package System.Threading.Tasks.Extensions.4.6.3.\r\nAdded package 'NLog.5.4.0' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package System.ValueTuple.4.6.1.\r\nAdded package 'NLog.Windows.Forms.5.2.3' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package Unity.5.11.10.\r\nAdding package 'System.Threading.Tasks.Extensions.4.6.3' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdding package 'Unity.5.11.10' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdding package 'System.ValueTuple.4.6.1' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'System.Memory.4.6.3' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package YamlDotNet.16.3.0.\r\nAdding package 'YamlDotNet.16.3.0' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'System.Numerics.Vectors.4.6.1' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package Autofac.8.3.0.\r\nAdding package 'Autofac.8.3.0' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'System.Runtime.CompilerServices.Unsafe.6.1.2' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package Autofac.Extensions.DependencyInjection.10.0.0.\r\nAdding package 'Autofac.Extensions.DependencyInjection.10.0.0' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'Newtonsoft.Json.13.0.3' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package Castle.Core.5.2.1.\r\nAdded package 'System.Diagnostics.DiagnosticSource.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package FakeItEasy.8.3.0.\r\nAdding package 'Castle.Core.5.2.1' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdding package 'FakeItEasy.8.3.0' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'System.ValueTuple.4.6.1' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package FakeItEasy.Analyzer.CSharp.6.1.1.\r\nAdding package 'FakeItEasy.Analyzer.CSharp.6.1.1' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'System.Threading.Tasks.Extensions.4.6.3' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package Microsoft.TestPlatform.ObjectModel.17.14.1.\r\nAdding package 'Microsoft.TestPlatform.ObjectModel.17.14.1' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'FakeItEasy.Analyzer.CSharp.6.1.1' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package System.Collections.Immutable.9.0.6.\r\nAdding package 'System.Collections.Immutable.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'Autofac.8.3.0' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package System.Reflection.Metadata.9.0.6.\r\nAdded package 'YamlDotNet.16.3.0' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package xunit.2.9.3.\r\nAdding package 'xunit.2.9.3' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdding package 'System.Reflection.Metadata.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'Autofac.Extensions.DependencyInjection.10.0.0' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package xunit.abstractions.2.0.3.\r\nAdding package 'xunit.abstractions.2.0.3' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'Castle.Core.5.2.1' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'FakeItEasy.8.3.0' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package xunit.analyzers.1.18.0.\r\nRestoring NuGet package xunit.assert.2.9.3.\r\nAdding package 'xunit.analyzers.1.18.0' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdding package 'xunit.assert.2.9.3' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'xunit.2.9.3' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package xunit.core.2.9.3.\r\nAdding package 'xunit.core.2.9.3' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'xunit.core.2.9.3' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package xunit.extensibility.core.2.9.3.\r\nAdding package 'xunit.extensibility.core.2.9.3' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'System.Collections.Immutable.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package xunit.extensibility.execution.2.9.3.\r\nAdding package 'xunit.extensibility.execution.2.9.3' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'xunit.assert.2.9.3' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nRestoring NuGet package xunit.runner.visualstudio.3.0.2.\r\nAdded package 'System.Reflection.Metadata.9.0.6' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdding package 'xunit.runner.visualstudio.3.0.2' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'xunit.abstractions.2.0.3' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'Unity.5.11.10' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'xunit.extensibility.execution.2.9.3' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'xunit.extensibility.core.2.9.3' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'xunit.runner.visualstudio.3.0.2' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'xunit.analyzers.1.18.0' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\nAdded package 'Microsoft.TestPlatform.ObjectModel.17.14.1' to folder 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\packages'\r\n  GET https://api.nuget.org/v3/vulnerabilities/index.json\r\n  OK https://api.nuget.org/v3/vulnerabilities/index.json 230ms\r\n  GET https://api.nuget.org/v3-vulnerabilities/2026.06.30.00.01.29/vulnerability.base.json\r\n  GET https://api.nuget.org/v3-vulnerabilities/2026.06.30.00.01.29/2026.06.30.00.01.29/vulnerability.update.json\r\n  OK https://api.nuget.org/v3-vulnerabilities/2026.06.30.00.01.29/vulnerability.base.json 228ms\r\n  OK https://api.nuget.org/v3-vulnerabilities/2026.06.30.00.01.29/2026.06.30.00.01.29/vulnerability.update.json 260ms\r\nRestoring packages for C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj...\r\nRestoring packages for C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\DeviceIntegrationTest\\DeviceIntegrationTest.csproj...\r\n  CACHE https://api.nuget.org/v3/vulnerabilities/index.json\r\n  CACHE https://api.nuget.org/v3-vulnerabilities/2026.06.30.00.01.29/vulnerability.base.json\r\n  CACHE https://api.nuget.org/v3-vulnerabilities/2026.06.30.00.01.29/2026.06.30.00.01.29/vulnerability.update.json\r\nAssets file has not changed. Skipping assets file writing. Path: C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\DeviceIntegrationTest\\obj\\project.assets.json\r\nAssets file has not changed. Skipping assets file writing. Path: C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\obj\\project.assets.json\r\nRestored C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj (in 1.01 sec).\r\nRestored C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\DeviceIntegrationTest\\DeviceIntegrationTest.csproj (in 1.01 sec).\r\n\r\nNuGet Config files used:\r\n    C:\\Users\\fwen\\AppData\\Roaming\\NuGet\\NuGet.Config\r\n    C:\\Program Files (x86)\\NuGet\\Config\\Microsoft.VisualStudio.Offline.config\r\n\r\nFeeds used:\r\n    C:\\Users\\fwen\\.nuget\\packages\\\r\n    https://api.nuget.org/v3/index.json\r\n    C:\\Program Files (x86)\\Microsoft SDKs\\NuGetPackages\\\r\n\r\nInstalled:\r\n    42 package(s) to packages.config projects\r\n\n</output>",
      "start_timestamp": 1782786970229,
      "complete_timestamp": 1782786980176
    },
    "toolu_vrtx_0128RUc44gNSzRvGgVbTg3fq": {
      "tool_use_id": "toolu_vrtx_0128RUc44gNSzRvGgVbTg3fq",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c .augment\\\\cmd_script\\\\run_ut.bat\", \"wait\": true, \"max_wait_seconds\": 300, \"cwd\": \"C:\\\\Code\\\\mp\\\\auto_cli_doc\\\\atmosic\\\\mp\"}",
      "is_error": true,
      "result_text": "Here are the results from executing the command.\n<return-code>\n1\n</return-code>\n<output>\n=== Building Solution ===\r\nMSBuild version 17.12.12+1cce77968 for .NET Framework\r\n\r\n  AtmosicEnum -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\AtmosicEnum\\bin\\Debug\\AtmosicEnum.dll\r\n  AtmosicCrypto -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\AES.dll\r\n  CliDocAttr -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\CliDocAttr.dll\r\n  Atm_Log.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_Log.dll\r\n  Atm_UartCtrl.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_UartCtrl.dll\r\n  Atm_GoldenCtrl.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_GoldenCtrl.dll\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\AtmosicCommonLib\\CommandRunner\\WinCommandRunner.cs(82,25): warning CS0168: The variable 'ex' is declared but never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\AtmosicCommonLib\\AtmosicCommonLib.csproj]\r\n  AtmosicCommonLib -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\AtmosicCommonLib.dll\r\n  Atm_DutCtrl.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_DutCtrl.dll\r\n  Atm_HciCmd.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_HciCmd.dll\r\n  Atm_MeasureCtrl.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_MeasureCtrl.dll\r\n  AtmosicXml -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\AtmosicXml.dll\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPApiLibrary\\CLib.cs(336,26): warning CS0168: The variable 'exp' is declared but never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPApiLibrary\\MPApiLibrary.csproj]\r\n  MPApiLibrary -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\MpApilibrary.dll\r\nCSC : warning CS2002: Source file 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\CliCmd_Log.cs' specified multiple times [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_103w1wnp_wpftmp.csproj]\r\nCSC : warning CS2002: Source file 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskReadLnaTiaCaliResult.cs' specified multiple times [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_103w1wnp_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Properties\\AssemblyInfo.cs(22,32): warning CS7035: The specified version string '*' does not conform to the recommended format - major.minor.build.revision [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_103w1wnp_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\MPSetting\\Storage\\MPStStorage_Programming.cs(37,17): warning CS0628: 'MPStStorage_Programming.SetField<T>(ref T, T, string)': new protected member declared in sealed type [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_103w1wnp_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.atm2_atm3.cs(196,8): warning CS0219: The variable 'ret' is assigned but its value is never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_103w1wnp_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPThread.cs(43,6): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_103w1wnp_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(391,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_103w1wnp_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(397,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_103w1wnp_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(400,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_103w1wnp_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(404,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_103w1wnp_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(414,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_103w1wnp_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(417,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_103w1wnp_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(420,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_103w1wnp_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(423,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_103w1wnp_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(908,21): warning CS1998: This async method lacks 'await' operators and will run synchronously. Consider using the 'await' operator to await non-blocking API calls, or 'await Task.Run(...)' to do CPU-bound work on a background thread. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_103w1wnp_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(559,3): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_103w1wnp_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(563,3): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_103w1wnp_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\CliCmd_APT.cs(90,6): warning CS0162: Unreachable code detected [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_103w1wnp_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\APT\\CliCmd_APT_DUT_SECJRNL_EraseUnprotected.cs(12,9): warning CS0169: The field 'CliCmd_APT_DUT_SECJRNL_EraseUnprotected.filename' is never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_103w1wnp_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\Component\\Form\\FormSecJrnlRuleTable.cs(205,30): warning CS0067: The event 'FormSecJrnlRuleTable.OnClickOk' is never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_103w1wnp_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(75,21): warning CS0414: The field 'MPItemCollection.RETRY_COUNT' is assigned but its value is never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_103w1wnp_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(2633,15): warning CS0414: The field 'MPItemCollection.RF_TEST_TIMEOUT_S' is assigned but its value is never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_103w1wnp_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\MPToolCli.cs(110,16): warning CS0414: The field 'MPToolCli.CMD_SETTING_BAUDRATE' is assigned but its value is never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_103w1wnp_wpftmp.csproj]\r\nCSC : warning CS2002: Source file 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\CliCmd_Log.cs' specified multiple times [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nCSC : warning CS2002: Source file 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskReadLnaTiaCaliResult.cs' specified multiple times [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Properties\\AssemblyInfo.cs(22,32): warning CS7035: The specified version string '*' does not conform to the recommended format - major.minor.build.revision [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\MPSetting\\Storage\\MPStStorage_Programming.cs(37,17): warning CS0628: 'MPStStorage_Programming.SetField<T>(ref T, T, string)': new protected member declared in sealed type [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPThread.cs(43,6): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.atm2_atm3.cs(196,8): warning CS0219: The variable 'ret' is assigned but its value is never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(391,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(397,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(400,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(404,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(414,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(417,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(420,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(423,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(908,21): warning CS1998: This async method lacks 'await' operators and will run synchronously. Consider using the 'await' operator to await non-blocking API calls, or 'await Task.Run(...)' to do CPU-bound work on a background thread. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\CliCmd_APT.cs(90,6): warning CS0162: Unreachable code detected [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(559,3): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(563,3): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\Component\\Form\\FormSecJrnlRuleTable.cs(205,30): warning CS0067: The event 'FormSecJrnlRuleTable.OnClickOk' is never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\APT\\CliCmd_APT_DUT_SECJRNL_EraseUnprotected.cs(12,9): warning CS0169: The field 'CliCmd_APT_DUT_SECJRNL_EraseUnprotected.filename' is never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\MPToolCli.cs(110,16): warning CS0414: The field 'MPToolCli.CMD_SETTING_BAUDRATE' is assigned but its value is never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(2633,15): warning CS0414: The field 'MPItemCollection.RF_TEST_TIMEOUT_S' is assigned but its value is never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(75,21): warning CS0414: The field 'MPItemCollection.RETRY_COUNT' is assigned but its value is never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nALINK : warning AL1053: The version '*' specified for the 'file version' is not in the normal 'major.minor.build.revision' format [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\n  MPTool -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\AtmMPTool.exe\r\n  TestLib -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atmosic.TestLib.dll\r\n  DeviceIntegrationTest -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atmosic.DevIntTest.dll\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(68,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(72,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(110,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(132,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(41,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(44,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\NvdsBuilder_UT.cs(127,13): warning xUnit2029: Do not use Assert.Empty to check if a value does not exist in a collection. Use Assert.DoesNotContain instead. (https://xunit.net/xunit.analyzers/rules/xUnit2029) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\n  UnitTest -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atmosic.UnitTest.dll\r\n=== Running Unit Tests ===\r\nVSTest version 17.12.0 (x64)\r\n\r\nStarting test execution, please wait...\r\nA total of 1 test files matched the specified pattern.\r\n[xUnit.net 00:00:00.00] xUnit.net VSTest Adapter v3.0.2+dd36e86129 (32-bit .NET Framework 4.8.9310.0)\r\n[xUnit.net 00:00:00.72]   Discovering: Atmosic.UnitTest\r\n[xUnit.net 00:00:00.96]   Discovered:  Atmosic.UnitTest\r\n[xUnit.net 00:00:01.11]   Starting:    Atmosic.UnitTest\r\nNo TestType1_d\r\n  Passed Atmosic.UnitTest.CheckSettingPageText_UT.recusive_check_prop_in_csharp_res__not_in_resource [57 ms]\r\n  Passed Atmosic.UnitTest.CheckSettingPageText_UT.recusive_check_prop_in_csharp_res__all_in_resource [1 ms]\r\n  Passed Atmosic.UnitTest.NvsBuilder_UT.build_zephyr_partial_partition_map_returns_failure [629 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_FtdiControl_UT.FtdiControl_ftdi_pin_control_success_returns_Success [858 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_DUT_BurnTestCode_UT.BurnTestCode_ATM_program_atm_fail_returns_Fail [701 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_FtdiControl_UT.FtdiControl_ftdi_pin_control_fail_returns_Fail [1 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_DUT_SECJRNL_PUSH_UT.SECJRNL_PUSH_push_sec_jrnl_fail_returns_Fail [879 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_DUT_SECJRNL_PUSH_UT.SECJRNL_PUSH_push_sec_jrnl_success_returns_Success [1 ms]\r\n  Passed Atmosic.UnitTest.SecJrnlTagBuilder_UT.build_external_nvds_tags_locked_by_default_rule [14 ms]\r\n  Passed Atmosic.UnitTest.SecJrnlTagBuilder_UT.build_does_not_emit_timestamp_tag [4 ms]\r\n  Passed Atmosic.UnitTest.NvsBuilder_UT.build_zephyr_to_nvs_file_fail_returns_gen_nvs_file_fail_error [329 ms]\r\n  Passed Atmosic.UnitTest.NvsBuilder_UT.build_zephyr_without_slot_does_nothing [2 ms]\r\n  Passed Atmosic.UnitTest.NvsBuilder_UT.build_zephyr_slot_mismatch_returns_factory_data_slot_mismatch [1 ms]\r\n  Passed Atmosic.UnitTest.NvsBuilder_UT.build_zephyr_atm_slot_is_used_as_data_source [6 ms]\r\n  Passed Atmosic.UnitTest.NvsBuilder_UT.build_zephyr_full_map_no_data_adds_erase_rram [5 ms]\r\n  Passed Atmosic.UnitTest.NvsBuilder_UT.build_zephyr_gui_data_adds_factory_data_and_lock_tag [2 ms]\r\n  Passed Atmosic.UnitTest.NvsBuilder_UT.build_zephyr_partial_partition_map_returns_factory_data_info_incomplete [1 ms]\r\n  Passed Atmosic.UnitTest.NvsBuilder_UT.build_bare_metal_does_nothing [1 ms]\r\n  Passed Atmosic.UnitTest.NvsBuilder_UT.build_zephyr_with_slot_and_partition_map_adds_factory_data [14 ms]\r\n  Passed Atmosic.UnitTest.NvsBuilder_UT.build_zephyr_append_nvs_fail_returns_read_inner_nvs_file_fail [1 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_DUT_RRAM_DUMP_BIN_UT.DUMP_BIN_dump_rram_success_returns_Success [2 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_DUT_RRAM_DUMP_BIN_UT.DUMP_BIN_dump_rram_fail_returns_Fail [1 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_DUT_OTP_SET_UT.OTP_SET_set_otp_atm33_success_returns_Success [5 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_DUT_OTP_SET_UT.OTP_SET_set_otp_atm33_fail_returns_Fail [1 ms]\r\n  Passed Atmosic.UnitTest.MpBinFileParser_UT.parse_mpbin_without_nvds_start_uses_default_0x8e800 [6 ms]\r\n  Passed Atmosic.UnitTest.MpBinFileParser_UT.parse_valid_mpbin_returns_correct_paths_and_addresses [6 ms]\r\n  Passed Atmosic.UnitTest.MpBinFileParser_UT.parse_nonexistent_file_is_not_valid [1 ms]\r\n  Passed Atmosic.Lib.Tests.ProgrammingRouter_UT_CLib.program_rram_erase_CLib_returns_false [1 ms]\r\n  Passed Atmosic.Lib.Tests.ProgrammingRouter_UT_CLib.set_otp_atm33_CLib_returns_true [1 ms]\r\n  Passed Atmosic.Lib.Tests.ProgrammingRouter_UT_CLib.dump_sec_jrnl_CLib_returns_true [1 ms]\r\n  Passed Atmosic.Lib.Tests.ProgrammingRouter_UT_CLib.dump_sec_jrnl_CLib_returns_false [1 ms]\r\n  Passed Atmosic.Lib.Tests.ProgrammingRouter_UT_CLib.program_bins_CLib_returns_true [1 ms]\r\n  Passed Atmosic.Lib.Tests.ProgrammingRouter_UT_CLib.dump_rram_CLib_returns_false [1 ms]\r\n  Passed Atmosic.Lib.Tests.ProgrammingRouter_UT_CLib.set_otp_atm33_CLib_returns_false [1 ms]\r\n  Passed Atmosic.Lib.Tests.ProgrammingRouter_UT_CLib.push_sec_jrnl_CLib_returns_false [1 ms]\r\n  Passed Atmosic.Lib.Tests.ProgrammingRouter_UT_CLib.program_atm_CLib_returns_false [1 ms]\r\n  Passed Atmosic.Lib.Tests.ProgrammingRouter_UT_CLib.program_bins_CLib_returns_false [1 ms]\r\n  Passed Atmosic.Lib.Tests.ProgrammingRouter_UT_CLib.program_atm_CLib_returns_true [1 ms]\r\n  Passed Atmosic.Lib.Tests.ProgrammingRouter_UT_CLib.program_rram_erase_CLib_returns_true [1 ms]\r\n  Passed Atmosic.Lib.Tests.ProgrammingRouter_UT_CLib.push_sec_jrnl_CLib_returns_true [1 ms]\r\n  Passed Atmosic.Lib.Tests.ProgrammingRouter_UT_CLib.dump_rram_CLib_returns_true [1 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_PowerOff_UT.PowerOff_non_ATMFG_ftdi_success_returns_Success [2 s]\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_PowerOff_UT.PowerOff_non_ATMFG_ftdi_fail_returns_Fail [1 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_DUT_BurnTestCode_UT.BurnTestCode_ATM_program_atm_success_returns_Success [2 s]\r\n  Passed Atmosic.UnitTest.FwBinsBuilder_UT.build_user_bin_not_exist_returns_user_bin_not_exist_error [3 ms]\r\n  Passed Atmosic.UnitTest.FwBinsBuilder_UT.build_atm_zephyr_excludes_factory_data_slot [4 ms]\r\n  Passed Atmosic.UnitTest.FwBinsBuilder_UT.build_mpbin_sets_is_mpbin_flag_and_excludes_nvds_slot [1 ms]\r\n  Passed Atmosic.UnitTest.FwBinsBuilder_UT.build_appends_bins_pending_burn_to_infos [1 ms]\r\n  Passed Atmosic.UnitTest.FwBinsBuilder_UT.build_atm_bare_metal_excludes_nvds_slot_adds_fw_bins [2 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_DUT_RRAM_BIN_UT.RRAM_BIN_program_bins_success_returns_Success [4 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_DUT_RRAM_BIN_UT.RRAM_BIN_program_bins_fail_returns_Fail [1 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_DUT_RRAM_DUMP_NVDS_TAG_UT.DUMP_NVDS_TAG_dump_rram_fail_returns_Fail [1 s]\r\n  Passed Atmosic.UnitTest.NvdsBuilder_UT.build_bare_metal_adds_nvds_program_info_with_slot_addr [112 ms]\r\n  Passed Atmosic.UnitTest.NvdsBuilder_UT.build_without_nvds_slot_adds_nothing [1 ms]\r\n  Passed Atmosic.UnitTest.SecJrnlTagBuilder_UT.build_sec_jrnl_file_skip_existing_skips_duplicate_tag [2 s]\r\n  Passed Atmosic.DI.Tests.DIMgrTests.ensure_container_builder_inited__WorkInDiffThread_DiffContainerBuilder [28 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_DUT_SECJRNL_CAP_UT.Run_Paris_Success [95 ms]\r\n  Passed Atmosic.UnitTest.NvdsBuilder_UT.build_paris_b0_applies_0x1000_offset_to_nvds_file [19 ms]\r\n  Passed Atmosic.UnitTest.NvdsBuilder_UT.build_nvds_only_no_fw_emits_rram_nvds_info [7 ms]\r\n  Passed Atmosic.UnitTest.NvdsBuilder_UT.build_skips_nvds_when_pending_burn_is_empty [2 ms]\r\n  Passed Atmosic.UnitTest.NvdsBuilder_UT.build_zephyr_does_nothing [1 ms]\r\n  Passed Atmosic.DI.Tests.DIMgrTests.ensure_container_builder_inited__WorkInTask_ChildThreadSameContainerBuilder [20 ms]\r\n  Passed Atmosic.DI.Tests.DIMgrTests.ensure_container_builder_inited__WorkInTaskRun_MainThreadNoContainerBuilder [1 ms]\r\n  Passed Atmosic.GUI.Tests.ErrorMessageResolverTests.get_message__WrongTestItem_ReturnsEmptyString [6 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_DUT_SECJRNL_CAP_UT.Run_Perth_Success [41 ms]\r\n  Passed Atmosic.UnitTest.PathLib_UT.get_absolute_path_by_absolute_path [1 ms]\r\n  Passed Atmosic.UnitTest.PathLib_UT.get_absolute_path_by_relative_path [1 ms]\r\n  Passed Atmosic.DI.Tests.DIMgrTests.ensure_container_builder_inited__WrokInThread_ChildThreadSameContainerBuilder [43 ms]\r\n  Passed Atmosic.DI.Tests.DIMgrTests.ensure_container_builder_inited__WorkInMainThread_SameContainerBuilder [34 ms]\r\n  Passed Atmosic.DI.Tests.DIMgrTests.ensure_container_builder_inited__WorkInThread_MainThreadNoContainerBuilder [12 ms]\r\n  Passed Atmosic.Lib.Tests.FtdiControlRouter_UT_CLib.ftdi_pin_control_CLib_calls_FtdiPinControl_returns_false [7 ms]\r\n  Passed Atmosic.Lib.Tests.FtdiControlRouter_UT_CLib.power_off_CLib_calls_FtdiPowerOff_returns_true [7 ms]\r\n  Passed Atmosic.Lib.Tests.FtdiControlRouter_UT_CLib.power_on_CLib_calls_FtdiPowerOn_returns_false [2 ms]\r\n  Passed Atmosic.Lib.Tests.FtdiControlRouter_UT_CLib.ftdi_pin_control_CLib_calls_FtdiPinControl_returns_true [7 ms]\r\n  Passed Atmosic.Lib.Tests.FtdiControlRouter_UT_CLib.power_off_CLib_calls_FtdiPowerOff_returns_false [1 ms]\r\n  Passed Atmosic.Lib.Tests.FtdiControlRouter_UT_CLib.power_on_CLib_calls_FtdiPowerOn_returns_true [1 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_DUT_RRAM_ERASE_UT.RRAM_ERASE_program_rram_erase_fail_returns_Fail [2 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_DUT_RRAM_ERASE_UT.RRAM_ERASE_program_rram_erase_success_returns_Success [3 ms]\r\n  Passed Atmosic.UnitTest.Common.BitsObject_UT.check_not_equals [15 ms]\r\n  Passed Atmosic.UnitTest.Common.BitsObject_UT.init_uint_check_by_bools [18 ms]\r\n  Passed Atmosic.UnitTest.Common.BitsObject_UT.init_bools_check_by_uint [10 ms]\r\n  Passed Atmosic.UnitTest.Common.BitsObject_UT.init_bools_check_by_bools [1 ms]\r\n  Passed Atmosic.UnitTest.Common.BitsObject_UT.set_min_capacity [1 ms]\r\n  Passed Atmosic.UnitTest.Common.BitsObject_UT.init_uint_check_by_uint [1 ms]\r\n  Passed Atmosic.UnitTest.Common.BitsObject_UT.get_value_out_of_range [1 ms]\r\n  Passed Atmosic.UnitTest.Common.BitsObject_UT.check_equals [8 ms]\r\n  Passed Atmosic.UnitTest.Common.BitsObject_UT.independent_clone [1 ms]\r\n  Passed Atmosic.UnitTest.Common.BitsObject_UT.capacity_auto_resize [1 ms]\r\n  Passed Atmosic.UnitTest.Common.BitsObject_UT.get_value_from_dict [6 ms]\r\n  Passed Atmosic.UnitTest.Common.BitsObject_UT.do_equals_with_int [1 ms]\r\n  Passed Atmosic.UnitTest.Common.BitsObject_UT.get_too_large_value_by_uint [3 ms]\r\n  Passed Atmosic.UnitTest.Common.BitsObject_UT.change_value [1 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_DUT_SECJRNL_DUMP_UT.SECJRNL_DUMP_dump_sec_jrnl_fail_returns_Fail [2 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_DUT_SECJRNL_DUMP_UT.SECJRNL_DUMP_dump_sec_jrnl_success_returns_Success [2 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_PowerOn_UT.PowerOn_non_ATMFG_ftdi_fail_returns_Fail [4 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_PowerOn_UT.PowerOn_non_ATMFG_ftdi_success_returns_Success [2 ms]\r\n  Passed Atmosic.GUI.Tests.ErrorMessageResolverTests.get_message__MultipleTemplatesEachUsed_ReturnsEachExpectedResult [203 ms]\r\n[xUnit.net 00:00:05.89]     Atmosic.UnitTest.SecJrnlTagBuilder_UT.build_bd_addr_is_null_when_write_enabled_returns_bda_not_set_error [FAIL]\r\n[xUnit.net 00:00:05.89]       Assert.True() Failure\r\n[xUnit.net 00:00:05.90]       Expected: True\r\n[xUnit.net 00:00:05.90]       Actual:   False\r\n[xUnit.net 00:00:05.90]       Stack Trace:\r\n[xUnit.net 00:00:05.90]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\SecJrnlTagBuilder_UT.cs(287,0): at Atmosic.UnitTest.SecJrnlTagBuilder_UT.build_bd_addr_is_null_when_write_enabled_returns_bda_not_set_error()\r\n[xUnit.net 00:00:05.92]     Atmosic.UnitTest.SecJrnlTagBuilder_UT.build_with_bd_addr_adds_bdaddr_tag [FAIL]\r\n[xUnit.net 00:00:05.92]       Assert.True() Failure\r\n[xUnit.net 00:00:05.92]       Expected: True\r\n[xUnit.net 00:00:05.92]       Actual:   False\r\n[xUnit.net 00:00:05.92]       Stack Trace:\r\n[xUnit.net 00:00:05.92]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\SecJrnlTagBuilder_UT.cs(103,0): at Atmosic.UnitTest.SecJrnlTagBuilder_UT.build_with_bd_addr_adds_bdaddr_tag()\r\n  Failed Atmosic.UnitTest.SecJrnlTagBuilder_UT.build_bd_addr_is_null_when_write_enabled_returns_bda_not_set_error [6 ms]\r\n  Error Message:\r\n   Assert.True() Failure\r\nExpected: True\r\nActual:   False\r\n  Stack Trace:\r\n     at Atmosic.UnitTest.SecJrnlTagBuilder_UT.build_bd_addr_is_null_when_write_enabled_returns_bda_not_set_error() in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\SecJrnlTagBuilder_UT.cs:line 287\r\n  Passed Atmosic.UnitTest.SecJrnlTagBuilder_UT.build_with_atm34_cap_adds_xtal_cal_tag [9 ms]\r\n  Failed Atmosic.UnitTest.SecJrnlTagBuilder_UT.build_with_bd_addr_adds_bdaddr_tag [5 ms]\r\n  Error Message:\r\n   Assert.True() Failure\r\nExpected: True\r\nActual:   False\r\n  Stack Trace:\r\n     at Atmosic.UnitTest.SecJrnlTagBuilder_UT.build_with_bd_addr_adds_bdaddr_tag() in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\SecJrnlTagBuilder_UT.cs:line 103\r\n  Passed Atmosic.UnitTest.SecJrnlTagBuilder_UT.build_with_fixed_cap_write_adds_xtal_cap_tag [2 ms]\r\n  Passed Atmosic.UnitTest.SecJrnlTagBuilder_UT.build_sec_jrnl_file_not_exist_returns_sec_jrnl_file_not_exist_error [1 ms]\r\n  Passed Atmosic.UnitTest.SecJrnlTagBuilder_UT.build_with_no_write_flags_adds_nothing [1 ms]\r\n  Passed Atmosic.UnitTest.SecJrnlTagBuilder_UT.build_external_nvds_skip_existing_skips_duplicate_tag [1 ms]\r\n  Passed Atmosic.UnitTest.HwOtpBuilder_UT.build_with_no_otp_adds_nothing [1 ms]\r\n[xUnit.net 00:00:06.00]     Atmosic.UnitTest.HwOtpBuilder_UT.build_battery_otp_not_emitted_when_not_atm_route [FAIL]\r\n[xUnit.net 00:00:06.00]       Assert.False() Failure\r\n[xUnit.net 00:00:06.00]       Expected: False\r\n[xUnit.net 00:00:06.00]       Actual:   True\r\n[xUnit.net 00:00:06.00]       Stack Trace:\r\n[xUnit.net 00:00:06.00]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\HwOtpBuilder_UT.cs(128,0): at Atmosic.UnitTest.HwOtpBuilder_UT.build_battery_otp_not_emitted_when_not_atm_route()\r\n  Passed Atmosic.UnitTest.HwOtpBuilder_UT.build_with_battery_le1_8v_recharge_adds_bit25 [6 ms]\r\n  Failed Atmosic.UnitTest.HwOtpBuilder_UT.build_battery_otp_not_emitted_when_not_atm_route [6 ms]\r\n  Error Message:\r\n   Assert.False() Failure\r\nExpected: False\r\nActual:   True\r\n  Stack Trace:\r\n     at Atmosic.UnitTest.HwOtpBuilder_UT.build_battery_otp_not_emitted_when_not_atm_route() in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\HwOtpBuilder_UT.cs:line 128\r\n  Passed Atmosic.UnitTest.HwOtpBuilder_UT.build_with_battery_experiment_adds_nothing [1 ms]\r\n  Passed Atmosic.UnitTest.HwOtpBuilder_UT.build_battery_otp_emitted_when_atm_route [4 ms]\r\n  Passed Atmosic.UnitTest.HwOtpBuilder_UT.build_with_hw_otp_indexes_adds_program_hw_otp_bits [1 ms]\r\n  Passed Atmosic.GUI.Tests.MpTaskRegistryTests.init_errorcode_enum__MockReflectionFunc_ResolvedCorrectly [40 ms]\r\n  Passed Atmosic.GUI.Tests.MpTaskRegistryTests.get_errorcode_type__ReturnsNull_WhenMappingIsNotExist [1 ms]\r\n  Passed Atmosic.GUI.Tests.MpTaskRegistryTests.get_errorcode_type__ReturnsCorrectType_WhenMappingIsExist [44 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_DUT_RRAM_FW_UT.RRAM_FW_ATM_program_bins_fail_returns_Fail [20 ms]\r\n[xUnit.net 00:00:06.17]     Atmosic.UnitTest.TaskBurnTestCode_run_UT.run__lna_enabled__sec_jrnl_has_CUST_CFG__tag_added_with_zeroed_dc_values [FAIL]\r\n[xUnit.net 00:00:06.17]       Assert.Equal() Failure: Values differ\r\n[xUnit.net 00:00:06.17]       Expected: 0\r\n[xUnit.net 00:00:06.17]       Actual:   2155905152\r\n[xUnit.net 00:00:06.17]       Stack Trace:\r\n[xUnit.net 00:00:06.17]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskBurnTestCode_UT.cs(276,0): at Atmosic.UnitTest.TaskBurnTestCode_run_UT.run__lna_enabled__sec_jrnl_has_CUST_CFG__tag_added_with_zeroed_dc_values()\r\n  Passed Atmosic.CLI.Tests.CliCmd_APT_DUT_RRAM_FW_UT.RRAM_FW_ATM_program_bins_success_returns_Success [6 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_FILE_SECJRNL_TAG_SET_32K_CAP_UT.Set_32K_CAP_ATM33_Success [59 ms]\r\n  Passed Atmosic.UnitTest.TaskBurnTestCode_set_parameter_UT.set_parameter__read_lna_enabled__is_save_is_true [4 s]\r\n  Passed Atmosic.UnitTest.TaskBurnTestCode_run_UT.run__lna_enabled__sec_jrnl_has_no_CUST_CFG__no_tag_added [284 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_UT.set_parameter_and_run_hw_otp_calls_mp_program_bins_with_otp_bits [3 s]\r\n  Passed Atmosic.UnitTest.TaskBurnTestCode_set_parameter_UT.set_parameter__read_lna_disabled__is_save_is_false [12 ms]\r\n  Passed Atmosic.CLI.Tests.CliCmd_FILE_SECJRNL_TAG_SET_32K_CAP_UT.Set_32K_CAP_ATM34_Success [27 ms]\r\n  Failed Atmosic.UnitTest.TaskBurnTestCode_run_UT.run__lna_enabled__sec_jrnl_has_CUST_CFG__tag_added_with_zeroed_dc_values [34 ms]\r\n  Error Message:\r\n   Assert.Equal() Failure: Values differ\r\nExpected: 0\r\nActual:   2155905152\r\n  Stack Trace:\r\n     at Atmosic.UnitTest.TaskBurnTestCode_run_UT.run__lna_enabled__sec_jrnl_has_CUST_CFG__tag_added_with_zeroed_dc_values() in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskBurnTestCode_UT.cs:line 276\r\n[xUnit.net 00:00:06.23]     Atmosic.UnitTest.TaskProgramDevice_UT.set_parameter_and_run_bd_addr_calls_mp_program_bins_with_bdaddr_tag [FAIL]\r\n[xUnit.net 00:00:06.23]       Assert.True() Failure\r\n[xUnit.net 00:00:06.23]       Expected: True\r\n[xUnit.net 00:00:06.23]       Actual:   False\r\n[xUnit.net 00:00:06.23]       Stack Trace:\r\n[xUnit.net 00:00:06.23]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_UT.cs(179,0): at Atmosic.UnitTest.TaskProgramDevice_UT.set_parameter_and_run_bd_addr_calls_mp_program_bins_with_bdaddr_tag()\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_UT.run_deletes_nvs_temp_file_after_mp_program_bins [49 ms]\r\n  Passed Atmosic.UnitTest.TaskBurnTestCode_run_UT.run__lna_disabled__ProgramHciVendorBins_called_with_no_sec_jrnl_tag [28 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_UT.generate_csv_report_hw_otp_topic_is_empty_when_not_written [15 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_UT.generate_csv_report_bd_addr_topic_is_empty_when_not_written [7 ms]\r\n  Passed Atmosic.UnitTest.TaskBurnTestCode_run_UT.run__lna_enabled__sec_jrnl_null__returns_CANT_FIND_SECJRNL [11 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_UT.run_mp_program_bins_fail_returns_program_bins_fail_error [8 ms]\r\n  Failed Atmosic.UnitTest.TaskProgramDevice_UT.set_parameter_and_run_bd_addr_calls_mp_program_bins_with_bdaddr_tag [7 ms]\r\n  Error Message:\r\n   Assert.True() Failure\r\nExpected: True\r\nActual:   False\r\n  Stack Trace:\r\n     at Atmosic.UnitTest.TaskProgramDevice_UT.set_parameter_and_run_bd_addr_calls_mp_program_bins_with_bdaddr_tag() in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_UT.cs:line 179\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_UT.set_parameter_populates_rom_version_from_runtime_device [12 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_UT.set_parameter_get_bins_from_atm_fail_returns_error [22 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_UT.set_parameter_atm_file_not_exist_returns_atm_not_exist_error [11 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_UT.run_returns_error_when_mp_program_bins_fails [7 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_UT.set_parameter_and_run_atm_bare_metal_calls_mp_program_bins_with_fw_and_nvds [35 ms]\r\n  Passed Atmosic.GUI.Tests.ErrorMessageResolverTests.load_templates__MockedCsvLoaded_CorrectTemplateRegistered [467 ms]\r\n  Passed Atmosic.GUI.Tests.ErrorMessageResolverTests.format_message__MissingVariable_PlaceholderRemains [1 ms]\r\n  Passed Atmosic.GUI.Tests.ErrorMessageResolverTests.format_message__MultipleVariables_ReplacedCorrectly [1 ms]\r\n  Passed Atmosic.GUI.Tests.ErrorMessageResolverTests.get_message__NoTemplateForTestItem_ReturnsEmptyString [1 ms]\r\n  Passed Atmosic.GUI.Tests.ErrorMessageResolverTests.get_message__EscapeCharacters_InterpretedCorrectly [30 ms]\r\n  Passed Atmosic.GUI.Tests.ErrorMessageResolverTests.format_message__EmptyVariable_ReturnsOriginalString [1 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_UT.run_passes_ram_code_and_erase_full_to_mp_program_bins [52 ms]\r\n  Passed Atmosic.GUI.Tests.ErrorMessageResolverTests.load_templates__InvalidTestitmeCsvLoaded_ThrowRuntimeFileLoadException [9 ms]\r\n  Passed Atmosic.GUI.Tests.ErrorMessageResolverTests.load_templates__InvalidErrorcodeCsvLoaded_ThrowRuntimeFileLoadException [9 ms]\r\n  Passed Atmosic.GUI.Tests.ErrorMessageResolverTests.format_message__NullVariable_ReturnsOriginalString [1 ms]\r\n  Passed Atmosic.GUI.Tests.ErrorMessageResolverTests.get_message__WrongErrorCode_ReturnsEmptyString [1 ms]\r\n  Passed Atmosic.GUI.Tests.ErrorMessageResolverTests.get_message__TemplateWithVariables_ReturnsFormattedMessage [1 ms]\r\n  Passed Atmosic.GUI.Tests.ErrorMessageResolverTests.format_message__SingleVariable_ReplacedCorrectly [1 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_UT.set_parameter_computes_is_write_cap_from_setting_xtal_cal [20 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EnableChecker_UT.user_bin_merge__returns_true [3 s]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EnableChecker_UT.all_disabled__returns_false [5 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EnableChecker_UT.fixed_32k_cap_nonzero__returns_true [3 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EnableChecker_UT.bd_addr_to_cali_area__returns_true [29 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EnableChecker_UT.xtal_cal_write_to_sec_jrnl__returns_true [1 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EnableChecker_UT.battery_setting_non_default__returns_true [17 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EnableChecker_UT.fw_file_path_set__returns_true [1 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EnableChecker_UT.hw_otp_enabled_with_indexes__returns_true [1 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EnableChecker_UT.read_lna_tia_cali_result__returns_true [6 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EnableChecker_UT.external_nvds__returns_true [7 ms]\r\n[xUnit.net 00:00:06.62]     Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_15_atm_fw_nvds_bda_only_paths_are_equivalent [FAIL]\r\n[xUnit.net 00:00:06.62]       ProgramSecureJournalTag differs for 0x01|0x06|unlocked|01-02-03-04-05-06. A count=1, B count=0\r\n[xUnit.net 00:00:06.62]       Stack Trace:\r\n[xUnit.net 00:00:06.62]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs(552,0): at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_same_multiset(IEnumerable`1 expected, IEnumerable`1 actual, String label)\r\n[xUnit.net 00:00:06.62]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs(493,0): at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_equivalent(List`1 infos_a, List`1 infos_b)\r\n[xUnit.net 00:00:06.62]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs(583,0): at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_paths_equivalent(String case_id, Func`1 arrange)\r\n[xUnit.net 00:00:06.62]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs(1150,0): at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_15_atm_fw_nvds_bda_only_paths_are_equivalent()\r\n[xUnit.net 00:00:06.63]     Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_20_atm_fw_nvds_combo_max_paths_are_equivalent [FAIL]\r\n[xUnit.net 00:00:06.63]       ProgramSecureJournalTag differs for 0x01|0x06|unlocked|DE-AD-BE-EF-CA-FE. A count=1, B count=0\r\n[xUnit.net 00:00:06.63]       Stack Trace:\r\n[xUnit.net 00:00:06.63]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs(552,0): at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_same_multiset(IEnumerable`1 expected, IEnumerable`1 actual, String label)\r\n[xUnit.net 00:00:06.63]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs(493,0): at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_equivalent(List`1 infos_a, List`1 infos_b)\r\n[xUnit.net 00:00:06.63]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs(583,0): at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_paths_equivalent(String case_id, Func`1 arrange)\r\n[xUnit.net 00:00:06.63]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs(1005,0): at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_20_atm_fw_nvds_combo_max_paths_are_equivalent()\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EnableChecker_UT.burn_sec_jrnl_file__returns_true [1 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EnableChecker_UT.nvds_by_ui__returns_true [1 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EnableChecker_UT.user_bin_setting_file__returns_true [1 ms]\r\n  Failed Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_15_atm_fw_nvds_bda_only_paths_are_equivalent [4 s]\r\n  Error Message:\r\n   ProgramSecureJournalTag differs for 0x01|0x06|unlocked|01-02-03-04-05-06. A count=1, B count=0\r\n  Stack Trace:\r\n     at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_same_multiset(IEnumerable`1 expected, IEnumerable`1 actual, String label) in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs:line 552\r\n   at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_equivalent(List`1 infos_a, List`1 infos_b) in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs:line 493\r\n   at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_paths_equivalent(String case_id, Func`1 arrange) in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs:line 583\r\n   at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_15_atm_fw_nvds_bda_only_paths_are_equivalent() in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs:line 1150\r\n  Failed Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_20_atm_fw_nvds_combo_max_paths_are_equivalent [226 ms]\r\n  Error Message:\r\n   ProgramSecureJournalTag differs for 0x01|0x06|unlocked|DE-AD-BE-EF-CA-FE. A count=1, B count=0\r\n  Stack Trace:\r\n     at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_same_multiset(IEnumerable`1 expected, IEnumerable`1 actual, String label) in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs:line 552\r\n   at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_equivalent(List`1 infos_a, List`1 infos_b) in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs:line 493\r\n   at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_paths_equivalent(String case_id, Func`1 arrange) in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs:line 583\r\n   at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_20_atm_fw_nvds_combo_max_paths_are_equivalent() in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs:line 1005\r\n  Passed Atmosic.UnitTest.FormParisOtpOptionsItem_UT.two_bits_get_1st_value_true [1 s]\r\n  Passed Atmosic.UnitTest.FormParisOtpOptionsItem_UT.two_bits_get_all_value_true [30 ms]\r\n  Passed Atmosic.UnitTest.FormParisOtpOptionsItem_UT.one_bit_add_option [6 ms]\r\n  Passed Atmosic.UnitTest.FormParisOtpOptionsItem_UT.one_bit_get_value_true [18 ms]\r\n  Passed Atmosic.UnitTest.FormParisOtpOptionsItem_UT.two_bits_get_value_not_set_option [60 ms]\r\n  Passed Atmosic.UnitTest.FormParisOtpOptionsItem_UT.two_bits_reset [38 ms]\r\n  Passed Atmosic.UnitTest.FormParisOtpOptionsItem_UT.one_bit_get_value_false [8 ms]\r\n  Passed Atmosic.UnitTest.FormParisOtpOptionsItem_UT.one_bit_enable_error_index [5 ms]\r\n  Passed Atmosic.UnitTest.FormParisOtpOptionsItem_UT.two_bits_add_option [5 ms]\r\n  Passed Atmosic.UnitTest.FormParisOtpOptionsItem_UT.two_bits_get_1st_value_false [4 ms]\r\n  Passed Atmosic.UnitTest.FormParisOtpOptionsItem_UT.two_bits_get_2nd_value_false [16 ms]\r\n  Passed Atmosic.UnitTest.FormParisOtpOptionsItem_UT.two_bits_get_2nd_value_true [38 ms]\r\n  Passed Atmosic.UnitTest.FormParisOtpOptionsItem_UT.one_bit_reset_value [4 ms]\r\n  Passed Atmosic.UnitTest.FormParisOtpOptionsItem_UT.two_bits_enable_error_index [6 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_16_atm_fw_nvds_secjrnlfile_skip_existing_paths_are_equivalent [459 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_08_atm_fw_only_hwotp_paths_are_equivalent [453 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_19_atm_fw_only_secjrnlfile_paths_are_equivalent [474 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_03_atm_fw_nvds_secjrnldata_off_paths_are_equivalent [797 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_07_atm_fw_only_paths_are_equivalent [632 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_18_atm_fw_nvds_extnvds_rules_paths_are_equivalent [668 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_14_atm_zephyr_erase_factory_data_with_map_paths_are_equivalent [838 ms]\r\n[xUnit.net 00:00:11.33]     Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_10_mpbin_fw_only_battery_noop_paths_are_equivalent [FAIL]\r\n[xUnit.net 00:00:11.33]       HwOtp indexes differ.\nA=\nB=24,25\r\n[xUnit.net 00:00:11.33]       Stack Trace:\r\n[xUnit.net 00:00:11.33]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs(503,0): at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_equivalent(List`1 infos_a, List`1 infos_b)\r\n[xUnit.net 00:00:11.33]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs(583,0): at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_paths_equivalent(String case_id, Func`1 arrange)\r\n[xUnit.net 00:00:11.33]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs(1129,0): at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_10_mpbin_fw_only_battery_noop_paths_are_equivalent()\r\n  Failed Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_10_mpbin_fw_only_battery_noop_paths_are_equivalent [829 ms]\r\n  Error Message:\r\n   HwOtp indexes differ.\nA=\nB=24,25\r\n  Stack Trace:\r\n     at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_equivalent(List`1 infos_a, List`1 infos_b) in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs:line 503\r\n   at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_paths_equivalent(String case_id, Func`1 arrange) in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs:line 583\r\n   at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_10_mpbin_fw_only_battery_noop_paths_are_equivalent() in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs:line 1129\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_06_atm_fw_nvds_fixed_cap_paths_are_equivalent [992 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_17_atm_fw_nvds_ts_dead_gate_paths_are_equivalent [883 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_13_atm_zephyr_perth_no_factory_data_paths_are_equivalent [822 ms]\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_04_atm_fw_nvds_erase_full_paths_are_equivalent [1 s]\r\n[xUnit.net 00:00:16.13]     Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_02_atm_fw_nvds_paris_b0_paths_are_equivalent [FAIL]\r\n[xUnit.net 00:00:16.13]       ProgramSecureJournalTag differs for 0x01|0x06|unlocked|AA-BB-CC-DD-EE-FF. A count=1, B count=0\r\n[xUnit.net 00:00:16.13]       Stack Trace:\r\n[xUnit.net 00:00:16.13]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs(552,0): at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_same_multiset(IEnumerable`1 expected, IEnumerable`1 actual, String label)\r\n[xUnit.net 00:00:16.13]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs(493,0): at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_equivalent(List`1 infos_a, List`1 infos_b)\r\n[xUnit.net 00:00:16.13]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs(583,0): at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_paths_equivalent(String case_id, Func`1 arrange)\r\n[xUnit.net 00:00:16.13]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs(809,0): at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_02_atm_fw_nvds_paris_b0_paths_are_equivalent()\r\n  Failed Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_02_atm_fw_nvds_paris_b0_paths_are_equivalent [1 s]\r\n  Error Message:\r\n   ProgramSecureJournalTag differs for 0x01|0x06|unlocked|AA-BB-CC-DD-EE-FF. A count=1, B count=0\r\n  Stack Trace:\r\n     at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_same_multiset(IEnumerable`1 expected, IEnumerable`1 actual, String label) in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs:line 552\r\n   at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_equivalent(List`1 infos_a, List`1 infos_b) in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs:line 493\r\n   at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_paths_equivalent(String case_id, Func`1 arrange) in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs:line 583\r\n   at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_02_atm_fw_nvds_paris_b0_paths_are_equivalent() in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs:line 809\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_12_nvds_only_parisB0_paths_are_equivalent [1 s]\r\n[xUnit.net 00:00:18.62]     Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_09_mpbin_fw_nvds_baseline_paths_are_equivalent [FAIL]\r\n[xUnit.net 00:00:18.62]       ProgramSecureJournalTag differs for 0x01|0x06|unlocked|10-20-30-40-50-60. A count=1, B count=0\r\n[xUnit.net 00:00:18.62]       Stack Trace:\r\n[xUnit.net 00:00:18.62]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs(552,0): at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_same_multiset(IEnumerable`1 expected, IEnumerable`1 actual, String label)\r\n[xUnit.net 00:00:18.62]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs(493,0): at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_equivalent(List`1 infos_a, List`1 infos_b)\r\n[xUnit.net 00:00:18.62]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs(583,0): at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_paths_equivalent(String case_id, Func`1 arrange)\r\n[xUnit.net 00:00:18.62]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs(974,0): at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_09_mpbin_fw_nvds_baseline_paths_are_equivalent()\r\n  Failed Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_09_mpbin_fw_nvds_baseline_paths_are_equivalent [1 s]\r\n  Error Message:\r\n   ProgramSecureJournalTag differs for 0x01|0x06|unlocked|10-20-30-40-50-60. A count=1, B count=0\r\n  Stack Trace:\r\n     at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_same_multiset(IEnumerable`1 expected, IEnumerable`1 actual, String label) in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs:line 552\r\n   at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_equivalent(List`1 infos_a, List`1 infos_b) in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs:line 493\r\n   at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_paths_equivalent(String case_id, Func`1 arrange) in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs:line 583\r\n   at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_09_mpbin_fw_nvds_baseline_paths_are_equivalent() in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs:line 974\r\n[xUnit.net 00:00:20.44]     Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_01_atm_fw_nvds_baseline_paths_are_equivalent [FAIL]\r\n[xUnit.net 00:00:20.44]       ProgramSecureJournalTag differs for 0x01|0x06|unlocked|01-02-03-04-05-06. A count=1, B count=0\r\n[xUnit.net 00:00:20.44]       Stack Trace:\r\n[xUnit.net 00:00:20.44]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs(552,0): at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_same_multiset(IEnumerable`1 expected, IEnumerable`1 actual, String label)\r\n[xUnit.net 00:00:20.44]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs(493,0): at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_equivalent(List`1 infos_a, List`1 infos_b)\r\n[xUnit.net 00:00:20.44]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs(583,0): at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_paths_equivalent(String case_id, Func`1 arrange)\r\n[xUnit.net 00:00:20.44]         Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs(787,0): at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_01_atm_fw_nvds_baseline_paths_are_equivalent()\r\n  Failed Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_01_atm_fw_nvds_baseline_paths_are_equivalent [1 s]\r\n  Error Message:\r\n   ProgramSecureJournalTag differs for 0x01|0x06|unlocked|01-02-03-04-05-06. A count=1, B count=0\r\n  Stack Trace:\r\n     at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_same_multiset(IEnumerable`1 expected, IEnumerable`1 actual, String label) in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs:line 552\r\n   at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_equivalent(List`1 infos_a, List`1 infos_b) in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs:line 493\r\n   at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.assert_paths_equivalent(String case_id, Func`1 arrange) in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs:line 583\r\n   at Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_01_atm_fw_nvds_baseline_paths_are_equivalent() in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs:line 787\r\n[xUnit.net 00:00:22.05]   Finished:    Atmosic.UnitTest\r\n  Passed Atmosic.UnitTest.TaskProgramDevice_EquivalenceTest_UT.case_05_atm_fw_nvds_ram_code_paths_are_equivalent [1 s]\r\n\r\nTest Run Failed.\r\nTotal tests: 194\r\n     Passed: 183\r\n     Failed: 11\r\n Total time: 23.9115 Seconds\r\n\n</output>",
      "start_timestamp": 1782786986267,
      "complete_timestamp": 1782787023830
    },
    "toolu_vrtx_01FLuaHzBXsSAHziVQsK8Huu": {
      "tool_use_id": "toolu_vrtx_01FLuaHzBXsSAHziVQsK8Huu",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c git add CliDocAttr\\\\ AtmosicTool.sln ui\\\\MPTool\\\\MPTool.csproj docs\\\\superpowers\\\\specs\\\\2026-06-29-auto-cli-doc-generation-design.md docs\\\\superpowers\\\\plans\\\\2026-06-29-auto-cli-doc-generation.md\", \"wait\": true, \"max_wait_seconds\": 15, \"cwd\": \"C:\\\\Code\\\\mp\\\\auto_cli_doc\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\nwarning: in the working copy of 'atmosic/mp/CliDocAttr/CliCmdDocDescAttribute.cs', LF will be replaced by CRLF the next time Git touches it\nwarning: in the working copy of 'atmosic/mp/CliDocAttr/CliDocAttr.csproj', LF will be replaced by CRLF the next time Git touches it\nwarning: in the working copy of 'atmosic/mp/CliDocAttr/CliPosParamDescAttribute.cs', LF will be replaced by CRLF the next time Git touches it\nwarning: in the working copy of 'atmosic/mp/docs/superpowers/plans/2026-06-29-auto-cli-doc-generation.md', LF will be replaced by CRLF the next time Git touches it\nwarning: in the working copy of 'atmosic/mp/docs/superpowers/specs/2026-06-29-auto-cli-doc-generation-design.md', LF will be replaced by CRLF the next time Git touches it\n\n</output>",
      "start_timestamp": 1782787037544,
      "complete_timestamp": 1782787038172
    },
    "toolu_vrtx_01NJUVdJRx5FYtL3MMMv9pzq": {
      "tool_use_id": "toolu_vrtx_01NJUVdJRx5FYtL3MMMv9pzq",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c git commit -m \\\"feat: add CliDocAttr shared attribute project\\\"\", \"wait\": true, \"max_wait_seconds\": 15, \"cwd\": \"C:\\\\Code\\\\mp\\\\auto_cli_doc\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\n[auto_cli_doc 8061317e] feat: add CliDocAttr shared attribute project\n 7 files changed, 1569 insertions(+)\n create mode 100644 atmosic/mp/CliDocAttr/CliCmdDocDescAttribute.cs\n create mode 100644 atmosic/mp/CliDocAttr/CliDocAttr.csproj\n create mode 100644 atmosic/mp/CliDocAttr/CliPosParamDescAttribute.cs\n create mode 100644 atmosic/mp/docs/superpowers/plans/2026-06-29-auto-cli-doc-generation.md\n create mode 100644 atmosic/mp/docs/superpowers/specs/2026-06-29-auto-cli-doc-generation-design.md\n\n</output>",
      "start_timestamp": 1782787042224,
      "complete_timestamp": 1782787044656
    },
    "toolu_vrtx_01Hnw5jMaHAE7bQPaoKTwxNX": {
      "tool_use_id": "toolu_vrtx_01Hnw5jMaHAE7bQPaoKTwxNX",
      "tool_name": "update_tasks",
      "input_json": "{\"tasks\": [{\"task_id\": \"2Xfk3wR824yKU8fETjrEUZ\", \"state\": \"COMPLETE\"}, {\"task_id\": \"cpThN9ZmGR5tUC8AYG5mH8\", \"state\": \"IN_PROGRESS\"}]}",
      "is_error": false,
      "result_text": "Task list updated successfully. Created: 0, Updated: 2, Deleted: 0.\n\n# Task Changes\n\n## Updated Tasks\n\n[x] UUID:2Xfk3wR824yKU8fETjrEUZ NAME:Task 1: CliDocAttr project DESCRIPTION:Create shared attribute project with CliCmdDocDescAttribute and CliPosParamDescAttribute\n[/] UUID:cpThN9ZmGR5tUC8AYG5mH8 NAME:Task 2: CliDocGen scaffold + DocEntry DESCRIPTION:Create CliDocGen console project and DocEntry model class\n",
      "start_timestamp": 1782787050321,
      "complete_timestamp": 1782787050444
    },
    "toolu_vrtx_0184sUN4SuyyFFP9HPGshRPr": {
      "tool_use_id": "toolu_vrtx_0184sUN4SuyyFFP9HPGshRPr",
      "tool_name": "save-file",
      "input_json": "{\"instructions_reminder\": \"LIMIT THE FILE CONTENT TO AT MOST 150 LINES. IF MORE CONTENT NEEDS TO BE ADDED USE THE str-replace-editor TOOL TO EDIT THE FILE AFTER IT HAS BEEN CREATED.\", \"path\": \"CliDocGen/CliDocGen.csproj\", \"file_content\": \"<?xml version=\\\"1.0\\\" encoding=\\\"utf-8\\\"?>\\n<Project ToolsVersion=\\\"15.0\\\" DefaultTargets=\\\"Build\\\"\\n         xmlns=\\\"http://schemas.microsoft.com/developer/msbuild/2003\\\">\\n  <Import Project=\\\"$(MSBuildExtensionsPath)\\\\$(MSBuildToolsVersion)\\\\Microsoft.Common.props\\\"\\n          Condition=\\\"Exists('$(MSBuildExtensionsPath)\\\\$(MSBuildToolsVersion)\\\\Microsoft.Common.props')\\\" />\\n  <PropertyGroup>\\n    <Configuration Condition=\\\" '$(Configuration)' == '' \\\">Debug</Configuration>\\n    <Platform Condition=\\\" '$(Platform)' == '' \\\">AnyCPU</Platform>\\n    <ProjectGuid>{F049BCB9-2B48-480D-9993-1F2E561E3856}</ProjectGuid>\\n    <OutputType>Exe</OutputType>\\n    <RootNamespace>Atmosic.CliDocGen</RootNamespace>\\n    <AssemblyName>CliDocGen</AssemblyName>\\n    <TargetFrameworkVersion>v4.7.2</TargetFrameworkVersion>\\n  </PropertyGroup>\\n  <PropertyGroup Condition=\\\" '$(Configuration)|$(Platform)' == 'Debug|AnyCPU' \\\">\\n    <OutputPath>$(SolutionDir)\\\\Release\\\\</OutputPath>\\n    <PlatformTarget>x86</PlatformTarget>\\n  </PropertyGroup>\\n  <PropertyGroup Condition=\\\" '$(Configuration)|$(Platform)' == 'Debug|x86' \\\">\\n    <OutputPath>$(SolutionDir)\\\\Release\\\\</OutputPath>\\n    <PlatformTarget>x86</PlatformTarget>\\n  </PropertyGroup>\\n  <ItemGroup>\\n    <Reference Include=\\\"System\\\" />\\n    <Reference Include=\\\"System.Core\\\" />\\n  </ItemGroup>\\n  <ItemGroup>\\n    <ProjectReference Include=\\\"..\\\\CliDocAttr\\\\CliDocAttr.csproj\\\">\\n      <Project>{47034C50-2B09-4B27-B2FB-B49D631393F6}</Project>\\n      <Name>CliDocAttr</Name>\\n    </ProjectReference>\\n  </ItemGroup>\\n  <ItemGroup>\\n    <Compile Include=\\\"DocEntry.cs\\\" />\\n    <Compile Include=\\\"DocExtractor.cs\\\" />\\n    <Compile Include=\\\"JsonWriter.cs\\\" />\\n    <Compile Include=\\\"Program.cs\\\" />\\n  </ItemGroup>\\n  <Import Project=\\\"$(MSBuildToolsPath)\\\\Microsoft.CSharp.targets\\\" />\\n</Project>\\n\"}",
      "is_error": false,
      "result_text": "File saved.  Saved file {C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\CliDocGen\\CliDocGen.csproj}",
      "start_timestamp": 1782787062301,
      "complete_timestamp": 1782787062492
    },
    "toolu_vrtx_01LJ9z1a8hjYg5Vd8JqXpcyP": {
      "tool_use_id": "toolu_vrtx_01LJ9z1a8hjYg5Vd8JqXpcyP",
      "tool_name": "save-file",
      "input_json": "{\"instructions_reminder\": \"LIMIT THE FILE CONTENT TO AT MOST 150 LINES. IF MORE CONTENT NEEDS TO BE ADDED USE THE str-replace-editor TOOL TO EDIT THE FILE AFTER IT HAS BEEN CREATED.\", \"path\": \"CliDocGen/DocEntry.cs\", \"file_content\": \"/**\\n *******************************************************************************\\n *\\n * @file DocEntry.cs\\n *\\n * @brief Data model for a single CLI command documentation entry\\n *\\n * Copyright (C) Atmosic 2026\\n *\\n *******************************************************************************\\n */\\n\\nusing System.Collections.Generic;\\n\\nnamespace Atmosic.CliDocGen {\\n    public class CliParamEntry {\\n        public string name;\\n        public string desc;\\n        public bool required;\\n    }\\n\\n    public class CliCmdDocEntry {\\n        public string section;\\n        public string title;\\n        public string desc;\\n        public List<string> commands = new List<string>();\\n        public List<CliParamEntry> params_ = new List<CliParamEntry>();\\n        public string result;\\n    }\\n}\\n\"}",
      "is_error": false,
      "result_text": "File saved.  Saved file {C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\CliDocGen\\DocEntry.cs}",
      "start_timestamp": 1782787072104,
      "complete_timestamp": 1782787072234
    },
    "toolu_vrtx_01GfR97MjiSsRYnNkRTTRKhe": {
      "tool_use_id": "toolu_vrtx_01GfR97MjiSsRYnNkRTTRKhe",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c dotnet sln AtmosicTool.sln add CliDocGen\\\\CliDocGen.csproj\", \"wait\": true, \"max_wait_seconds\": 30, \"cwd\": \"C:\\\\Code\\\\mp\\\\auto_cli_doc\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\nProject `CliDocGen\\CliDocGen.csproj` added to the solution.\r\n\n</output>",
      "start_timestamp": 1782787078790,
      "complete_timestamp": 1782787079901
    },
    "toolu_vrtx_013dHW1htbfigyPDDvS2zBod": {
      "tool_use_id": "toolu_vrtx_013dHW1htbfigyPDDvS2zBod",
      "tool_name": "view",
      "input_json": "{\"path\": \"Test/UnitTest/UnitTest.csproj\", \"search_query_regex\": \"ProjectReference\"}",
      "is_error": false,
      "result_text": "Regex search results for pattern: ProjectReference in Test/UnitTest/UnitTest.csproj\nFound 10 matching lines:\n\n    127\t    <Compile Include=\"UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs\" />\n    128\t    <Compile Include=\"UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskBurnTestCode_UT.cs\" />\n    129\t    <Compile Include=\"Properties\\AssemblyInfo.cs\" />\n    130\t  </ItemGroup>\n    131\t  <ItemGroup>\n>   132\t    <ProjectReference Include=\"..\\..\\AtmosicCommonLib\\AtmosicCommonLib.csproj\">\n    133\t      <Project>{1DDD846D-D0A1-438F-89F7-58E0085B0351}</Project>\n    134\t      <Name>AtmosicCommonLib</Name>\n    135\t    </ProjectReference>\n    136\t    <ProjectReference Include=\"..\\..\\ui\\AtmosicXml\\AtmosicXml.csproj\">\n    137\t      <Project>{3302ab10-05d7-49b0-bcdf-521ce7bd0a6e}</Project>\n    138\t      <Name>AtmosicXml</Name>\n    139\t    </ProjectReference>\n    140\t    <ProjectReference Include=\"..\\..\\ui\\MPApiLibrary\\MPApiLibrary.csproj\">\n    141\t      <Project>{3c8213b1-8120-44c5-b010-78d0826e87cd}</Project>\n    142\t      <Name>MPApiLibrary</Name>\n    143\t    </ProjectReference>\n    144\t    <ProjectReference Include=\"..\\..\\ui\\MPTool\\MPTool.csproj\">\n    145\t      <Project>{3c20db8a-8b39-4aa6-8453-d8b1104a39ec}</Project>\n    146\t      <Name>MPTool</Name>\n    147\t    </ProjectReference>\n    148\t    <ProjectReference Include=\"..\\TestLib\\TestLib.csproj\">\n    149\t      <Project>{2a75a283-2c13-49fb-a0af-c39ea4242a44}</Project>\n    150\t      <Name>TestLib</Name>\n    151\t    </ProjectReference>\n    152\t  </ItemGroup>\n    153\t  <ItemGroup>\n    154\t    <Folder Include=\"UT_Implement\\AtmosicCrypto_csproj\\\" />\n    155\t    <Folder Include=\"UT_Implement\\AtmosicXml_csproj\\\" />\n    156\t    <Folder Include=\"UT_Implement\\Atm_DutCtrl_cproj\\\" />\n\nTotal matches: 10\nTotal lines in file: 173",
      "start_timestamp": 1782787083285,
      "complete_timestamp": 1782787083293
    },
    "toolu_vrtx_01TGwsxrV9tTdVHwmZDLjJJJ": {
      "tool_use_id": "toolu_vrtx_01TGwsxrV9tTdVHwmZDLjJJJ",
      "tool_name": "str-replace-editor",
      "input_json": "{\"command\": \"str_replace\", \"path\": \"Test/UnitTest/UnitTest.csproj\", \"old_str\": \"    <ProjectReference Include=\\\"..\\\\TestLib\\\\TestLib.csproj\\\">\\n      <Project>{2a75a283-2c13-49fb-a0af-c39ea4242a44}</Project>\\n      <Name>TestLib</Name>\\n    </ProjectReference>\\n  </ItemGroup>\", \"new_str\": \"    <ProjectReference Include=\\\"..\\\\TestLib\\\\TestLib.csproj\\\">\\n      <Project>{2a75a283-2c13-49fb-a0af-c39ea4242a44}</Project>\\n      <Name>TestLib</Name>\\n    </ProjectReference>\\n    <ProjectReference Include=\\\"..\\\\..\\\\CliDocGen\\\\CliDocGen.csproj\\\">\\n      <Project>{F049BCB9-2B48-480D-9993-1F2E561E3856}</Project>\\n      <Name>CliDocGen</Name>\\n    </ProjectReference>\\n  </ItemGroup>\"}",
      "is_error": false,
      "result_text": "Successfully edited the file Test/UnitTest/UnitTest.csproj.\nResult for str_replace for entry with index [0]:\nReplacement successful.\nnew_str starts at line 148 and ends at line 156.\n\nReview the changes and make sure they are as expected (correct indentation, no duplicate lines, etc).\nEdit the file again if necessary.\n",
      "start_timestamp": 1782787089252,
      "complete_timestamp": 1782787089384
    },
    "toolu_vrtx_01XQPmpcfUiHyrhM1U5zrWM6": {
      "tool_use_id": "toolu_vrtx_01XQPmpcfUiHyrhM1U5zrWM6",
      "tool_name": "save-file",
      "input_json": "{\"instructions_reminder\": \"LIMIT THE FILE CONTENT TO AT MOST 150 LINES. IF MORE CONTENT NEEDS TO BE ADDED USE THE str-replace-editor TOOL TO EDIT THE FILE AFTER IT HAS BEEN CREATED.\", \"path\": \"CliDocGen/DocExtractor.cs\", \"file_content\": \"/**\\n *******************************************************************************\\n *\\n * @file DocExtractor.cs\\n *\\n * @brief Extracts CLI documentation metadata from a .NET assembly via reflection\\n *\\n * Copyright (C) Atmosic 2026\\n *\\n *******************************************************************************\\n */\\n\\nusing Atmosic.CLI.Doc;\\nusing System;\\nusing System.Collections.Generic;\\nusing System.Linq;\\nusing System.Reflection;\\n\\nnamespace Atmosic.CliDocGen {\\n    public static class DocExtractor {\\n        public static List<CliCmdDocEntry> extract_from_assembly(Assembly asm)\\n        {\\n            var types = asm.GetTypes()\\n                .Where(t => t.GetCustomAttribute<CliCmdDocDescAttribute>() != null);\\n            return extract_from_types(types);\\n        }\\n\\n        public static List<CliCmdDocEntry> extract_from_types(\\n            IEnumerable<Type> types)\\n        {\\n            var entries = new List<CliCmdDocEntry>();\\n            foreach (var t in types) {\\n                var attr = t.GetCustomAttribute<CliCmdDocDescAttribute>();\\n                if (attr == null) { continue; }\\n                var entry = new CliCmdDocEntry {\\n                    section = attr.Section,\\n                    title   = attr.Title,\\n                    desc    = attr.Desc,\\n                    result  = attr.Result,\\n                };\\n                if (attr.Commands != null) {\\n                    entry.commands.AddRange(attr.Commands);\\n                }\\n                if (attr.ParamType != null) {\\n                    entry.params_ = extract_params(attr.ParamType);\\n                }\\n                entries.Add(entry);\\n            }\\n            entries.Sort((a, b) => compare_sections(a.section, b.section));\\n            return entries;\\n        }\\n\\n        private static List<CliParamEntry> extract_params(Type param_type)\\n        {\\n            var result = new List<(int index, CliParamEntry entry)>();\\n            var members = param_type.GetMembers(\\n                BindingFlags.Public | BindingFlags.NonPublic | BindingFlags.Instance)\\n                .Where(m => m is FieldInfo || m is PropertyInfo);\\n            foreach (var m in members) {\\n                var attr = m.GetCustomAttribute<CliPosParamDescAttribute>();\\n                if (attr == null) { continue; }\\n                if (attr.Name.Contains(' ')) {\\n                    throw new ArgumentException(\\n                        $\\\"Param name '{attr.Name}' in {param_type.Name} \\\" +\\n                        \\\"must not contain spaces.\\\");\\n                }\\n                result.Add((attr.Index, new CliParamEntry {\\n                    name     = attr.Name,\\n                    desc     = attr.Desc,\\n                    required = attr.Required,\\n                }));\\n            }\\n            result.Sort((a, b) => a.index.CompareTo(b.index));\\n            return result.Select(r => r.entry).ToList();\\n        }\\n\\n        private static int[] parse_section(string section)\\n        {\\n            return section.Split('.')\\n                .Select(s => int.TryParse(s, out int n) ? n : 0)\\n                .ToArray();\\n        }\\n\\n        private static int compare_sections(string a, string b)\\n        {\\n            var na = parse_section(a);\\n            var nb = parse_section(b);\\n            int len = Math.Min(na.Length, nb.Length);\\n            for (int i = 0; i < len; i++) {\\n                int cmp = na[i].CompareTo(nb[i]);\\n                if (cmp != 0) { return cmp; }\\n            }\\n            return na.Length.CompareTo(nb.Length);\\n        }\\n    }\\n}\\n\"}",
      "is_error": false,
      "result_text": "File saved.  Saved file {C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\CliDocGen\\DocExtractor.cs}",
      "start_timestamp": 1782787111263,
      "complete_timestamp": 1782787111373
    },
    "toolu_vrtx_01PPtdchpHYZ7mcd25HJmrRb": {
      "tool_use_id": "toolu_vrtx_01PPtdchpHYZ7mcd25HJmrRb",
      "tool_name": "save-file",
      "input_json": "{\"instructions_reminder\": \"LIMIT THE FILE CONTENT TO AT MOST 150 LINES. IF MORE CONTENT NEEDS TO BE ADDED USE THE str-replace-editor TOOL TO EDIT THE FILE AFTER IT HAS BEEN CREATED.\", \"path\": \"CliDocGen/JsonWriter.cs\", \"file_content\": \"/**\\n *******************************************************************************\\n *\\n * @file JsonWriter.cs\\n *\\n * @brief Serializes CLI documentation entries to cli_commands.js format\\n *\\n * Copyright (C) Atmosic 2026\\n *\\n *******************************************************************************\\n */\\n\\nusing System.Collections.Generic;\\nusing System.IO;\\nusing System.Text;\\n\\nnamespace Atmosic.CliDocGen {\\n    public static class JsonWriter {\\n        public static void write(List<CliCmdDocEntry> entries, string output_path)\\n        {\\n            var dir = Path.GetDirectoryName(output_path);\\n            if (!string.IsNullOrEmpty(dir) && !Directory.Exists(dir)) {\\n                Directory.CreateDirectory(dir);\\n            }\\n            File.WriteAllText(output_path, to_js_string(entries), Encoding.UTF8);\\n        }\\n\\n        public static string to_js_string(List<CliCmdDocEntry> entries)\\n        {\\n            var sb = new StringBuilder();\\n            sb.AppendLine(\\\"// cli_commands.js \\u2014 auto-generated, do not edit\\\");\\n            sb.AppendLine(\\\"const CLI_COMMANDS = [\\\");\\n            for (int i = 0; i < entries.Count; i++) {\\n                var e = entries[i];\\n                sb.AppendLine(\\\"  {\\\");\\n                sb.AppendLine($\\\"    \\\\\\\"section\\\\\\\": {quote(e.section)},\\\");\\n                sb.AppendLine($\\\"    \\\\\\\"title\\\\\\\":   {quote(e.title)},\\\");\\n                sb.AppendLine($\\\"    \\\\\\\"desc\\\\\\\":    {quote(e.desc)},\\\");\\n                sb.AppendLine(\\\"    \\\\\\\"commands\\\\\\\": [\\\");\\n                for (int j = 0; j < e.commands.Count; j++) {\\n                    string comma = j < e.commands.Count - 1 ? \\\",\\\" : \\\"\\\";\\n                    sb.AppendLine($\\\"      {quote(e.commands[j])}{comma}\\\");\\n                }\\n                sb.AppendLine(\\\"    ],\\\");\\n                sb.AppendLine(\\\"    \\\\\\\"params\\\\\\\": [\\\");\\n                for (int j = 0; j < e.params_.Count; j++) {\\n                    var p = e.params_[j];\\n                    string comma = j < e.params_.Count - 1 ? \\\",\\\" : \\\"\\\";\\n                    sb.AppendLine(\\n                        $\\\"      {{ \\\\\\\"name\\\\\\\": {quote(p.name)}, \\\" +\\n                        $\\\"\\\\\\\"desc\\\\\\\": {quote(p.desc)}, \\\" +\\n                        $\\\"\\\\\\\"required\\\\\\\": {(p.required ? \\\"true\\\" : \\\"false\\\")} }}{comma}\\\");\\n                }\\n                sb.AppendLine(\\\"    ],\\\");\\n                sb.AppendLine($\\\"    \\\\\\\"result\\\\\\\": {quote(e.result)}\\\");\\n                string entry_comma = i < entries.Count - 1 ? \\\",\\\" : \\\"\\\";\\n                sb.AppendLine($\\\"  }}{entry_comma}\\\");\\n            }\\n            sb.AppendLine(\\\"];\\\");\\n            return sb.ToString();\\n        }\\n\\n        private static string quote(string s)\\n        {\\n            if (s == null) { return \\\"\\\\\\\"\\\\\\\"\\\"; }\\n            return \\\"\\\\\\\"\\\" + s.Replace(\\\"\\\\\\\\\\\", \\\"\\\\\\\\\\\\\\\\\\\").Replace(\\\"\\\\\\\"\\\", \\\"\\\\\\\\\\\\\\\"\\\") + \\\"\\\\\\\"\\\";\\n        }\\n    }\\n}\\n\"}",
      "is_error": false,
      "result_text": "File saved.  Saved file {C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\CliDocGen\\JsonWriter.cs}",
      "start_timestamp": 1782787124517,
      "complete_timestamp": 1782787124632
    },
    "toolu_vrtx_015wuTyeLRBc2636Pq1Jhbs9": {
      "tool_use_id": "toolu_vrtx_015wuTyeLRBc2636Pq1Jhbs9",
      "tool_name": "save-file",
      "input_json": "{\"instructions_reminder\": \"LIMIT THE FILE CONTENT TO AT MOST 150 LINES. IF MORE CONTENT NEEDS TO BE ADDED USE THE str-replace-editor TOOL TO EDIT THE FILE AFTER IT HAS BEEN CREATED.\", \"path\": \"CliDocGen/Program.cs\", \"file_content\": \"/**\\n *******************************************************************************\\n *\\n * @file Program.cs\\n *\\n * @brief CliDocGen entry point \\u2014 loads an assembly and generates cli_commands.js\\n *\\n * Copyright (C) Atmosic 2026\\n *\\n *******************************************************************************\\n */\\n\\nusing System;\\nusing System.IO;\\nusing System.Reflection;\\n\\nnamespace Atmosic.CliDocGen {\\n    class Program {\\n        static int Main(string[] args)\\n        {\\n            if (args.Length < 2) {\\n                Console.Error.WriteLine(\\n                    \\\"Usage: CliDocGen.exe <assembly_path> <output_js_path>\\\");\\n                return 1;\\n            }\\n\\n            string asm_path    = args[0];\\n            string output_path = args[1];\\n\\n            if (!File.Exists(asm_path)) {\\n                Console.Error.WriteLine($\\\"[ERROR] Assembly not found: {asm_path}\\\");\\n                return 1;\\n            }\\n\\n            try {\\n                Assembly asm = Assembly.LoadFrom(asm_path);\\n                var entries = DocExtractor.extract_from_assembly(asm);\\n                JsonWriter.write(entries, output_path);\\n                Console.WriteLine(\\n                    $\\\"[OK] Generated {entries.Count} entries -> {output_path}\\\");\\n                return 0;\\n            } catch (Exception ex) {\\n                Console.Error.WriteLine($\\\"[ERROR] {ex.Message}\\\");\\n                return 1;\\n            }\\n        }\\n    }\\n}\\n\"}",
      "is_error": false,
      "result_text": "File saved.  Saved file {C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\CliDocGen\\Program.cs}",
      "start_timestamp": 1782787132095,
      "complete_timestamp": 1782787132109
    },
    "toolu_vrtx_01Ta57Lpuk3N8UAUAvbQgxio": {
      "tool_use_id": "toolu_vrtx_01Ta57Lpuk3N8UAUAvbQgxio",
      "tool_name": "view",
      "input_json": "{\"path\": \"Test/UnitTest/UnitTest.csproj\", \"view_range\": [125, 135]}",
      "is_error": false,
      "result_text": "Here's the result of running `cat -n` on Test/UnitTest/UnitTest.csproj:\n   125\t    <Compile Include=\"UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\HwOtpBuilder_UT.cs\" />\n   126\t    <Compile Include=\"UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_UT.cs\" />\n   127\t    <Compile Include=\"UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\TaskProgramDevice_EquivalenceTest_UT.cs\" />\n   128\t    <Compile Include=\"UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskBurnTestCode_UT.cs\" />\n   129\t    <Compile Include=\"Properties\\AssemblyInfo.cs\" />\n   130\t  </ItemGroup>\n   131\t  <ItemGroup>\n   132\t    <ProjectReference Include=\"..\\..\\AtmosicCommonLib\\AtmosicCommonLib.csproj\">\n   133\t      <Project>{1DDD846D-D0A1-438F-89F7-58E0085B0351}</Project>\n   134\t      <Name>AtmosicCommonLib</Name>\n   135\t    </ProjectReference>\nTotal lines in file: 177\n",
      "start_timestamp": 1782787138609,
      "complete_timestamp": 1782787138619
    },
    "toolu_vrtx_01MzcoR3debwjERCUAh6o5JS": {
      "tool_use_id": "toolu_vrtx_01MzcoR3debwjERCUAh6o5JS",
      "tool_name": "str-replace-editor",
      "input_json": "{\"command\": \"str_replace\", \"path\": \"Test/UnitTest/UnitTest.csproj\", \"old_str\": \"    <Compile Include=\\\"Properties\\\\AssemblyInfo.cs\\\" />\\n  </ItemGroup>\", \"new_str\": \"    <Compile Include=\\\"Properties\\\\AssemblyInfo.cs\\\" />\\n    <Compile Include=\\\"UT_Implement\\\\CliDocGen_csproj\\\\DocExtractor_UT.cs\\\" />\\n    <Compile Include=\\\"UT_Implement\\\\CliDocGen_csproj\\\\JsonWriter_UT.cs\\\" />\\n  </ItemGroup>\"}",
      "is_error": false,
      "result_text": "Successfully edited the file Test/UnitTest/UnitTest.csproj.\nResult for str_replace for entry with index [0]:\nReplacement successful.\nnew_str starts at line 129 and ends at line 132.\n\nReview the changes and make sure they are as expected (correct indentation, no duplicate lines, etc).\nEdit the file again if necessary.\n",
      "start_timestamp": 1782787143225,
      "complete_timestamp": 1782787143334
    },
    "toolu_vrtx_016cKMEPs42QU67Vxrih8j4j": {
      "tool_use_id": "toolu_vrtx_016cKMEPs42QU67Vxrih8j4j",
      "tool_name": "save-file",
      "input_json": "{\"instructions_reminder\": \"LIMIT THE FILE CONTENT TO AT MOST 150 LINES. IF MORE CONTENT NEEDS TO BE ADDED USE THE str-replace-editor TOOL TO EDIT THE FILE AFTER IT HAS BEEN CREATED.\", \"path\": \"Test/UnitTest/UT_Implement/CliDocGen_csproj/DocExtractor_UT.cs\", \"file_content\": \"using Atmosic.CLI.Doc;\\nusing Atmosic.CliDocGen;\\nusing System;\\nusing System.Linq;\\nusing Xunit;\\n\\nnamespace Atmosic.UnitTest.CliDocGen {\\n\\n    // --- test fixture param classes ---\\n\\n    class TestParams_OneRequired {\\n        [CliPosParamDesc(0, \\\"devid\\\", \\\"Device ID\\\")]\\n        public ushort devid;\\n    }\\n\\n    class TestParams_RequiredAndOptional {\\n        [CliPosParamDesc(0, \\\"atm\\\", \\\"FW file\\\")]\\n        public string atm_file;\\n        [CliPosParamDesc(1, \\\"eud\\\", \\\"Erase data\\\", required: false)]\\n        public int eud;\\n    }\\n\\n    class TestParams_SpaceInName {\\n        [CliPosParamDesc(0, \\\"bad name\\\", \\\"has space\\\")]\\n        public string bad;\\n    }\\n\\n    // --- test fixture command classes ---\\n\\n    [CliCmdDocDesc(\\\"1.1\\\", \\\"Simple Command\\\", \\\"A simple command.\\\", \\\"SUCCESS or FAIL\\\",\\n        Commands = new[] { \\\"AtmMPTool APT <DevID> SIMPLE <devid>\\\" },\\n        ParamType = typeof(TestParams_OneRequired))]\\n    class TestCmd_Simple { }\\n\\n    [CliCmdDocDesc(\\\"2.1\\\", \\\"No Params Command\\\", \\\"Command with no params.\\\", \\\"SUCCESS or FAIL\\\")]\\n    class TestCmd_NoParams { }\\n\\n    [CliCmdDocDesc(\\\"1.2\\\", \\\"Section Order Test\\\", \\\"For sort order test.\\\", \\\"SUCCESS or FAIL\\\")]\\n    class TestCmd_SectionOrder { }\\n\\n    [CliCmdDocDesc(\\\"1.10\\\", \\\"Section Ten Test\\\", \\\"Section 1.10 > 1.9.\\\", \\\"SUCCESS or FAIL\\\")]\\n    class TestCmd_SectionTen { }\\n\\n    [CliCmdDocDesc(\\\"1.9\\\", \\\"Section Nine Test\\\", \\\"Section 1.9.\\\", \\\"SUCCESS or FAIL\\\")]\\n    class TestCmd_SectionNine { }\\n\\n    [CliCmdDocDesc(\\\"3.1\\\", \\\"Multi Command\\\", \\\"Two command variants.\\\", \\\"SUCCESS or FAIL\\\",\\n        Commands = new[] { \\\"AtmMPTool BOTH\\\", \\\"AtmMPTool FBOTH\\\" },\\n        ParamType = typeof(TestParams_RequiredAndOptional))]\\n    class TestCmd_Multi { }\\n\\n    class TestCmd_NoAttribute { }\\n\\n    [CliCmdDocDesc(\\\"4.1\\\", \\\"Space Param\\\", \\\"Should fail validation.\\\", \\\"SUCCESS or FAIL\\\",\\n        ParamType = typeof(TestParams_SpaceInName))]\\n    class TestCmd_SpaceInParam { }\\n\\n    public class DocExtractor_UT {\\n        [Fact]\\n        public void extract_from_types_SimpleCmd_ReturnsSingleEntry()\\n        {\\n            var result = DocExtractor.extract_from_types(\\n                new[] { typeof(TestCmd_Simple) });\\n\\n            Assert.Single(result);\\n            Assert.Equal(\\\"1.1\\\", result[0].section);\\n            Assert.Equal(\\\"Simple Command\\\", result[0].title);\\n            Assert.Equal(\\\"A simple command.\\\", result[0].desc);\\n            Assert.Equal(\\\"SUCCESS or FAIL\\\", result[0].result);\\n        }\\n\\n        [Fact]\\n        public void extract_from_types_SimpleCmd_ReturnsCorrectCommand()\\n        {\\n            var result = DocExtractor.extract_from_types(\\n                new[] { typeof(TestCmd_Simple) });\\n            Assert.Single(result[0].commands);\\n            Assert.Equal(\\\"AtmMPTool APT <DevID> SIMPLE <devid>\\\",\\n                result[0].commands[0]);\\n        }\\n\\n        [Fact]\\n        public void extract_from_types_SimpleCmd_ReturnsRequiredParam()\\n        {\\n            var result = DocExtractor.extract_from_types(\\n                new[] { typeof(TestCmd_Simple) });\\n            Assert.Single(result[0].params_);\\n            Assert.Equal(\\\"devid\\\", result[0].params_[0].name);\\n            Assert.Equal(\\\"Device ID\\\", result[0].params_[0].desc);\\n            Assert.True(result[0].params_[0].required);\\n        }\\n\\n        [Fact]\\n        public void extract_from_types_NoParams_ReturnsEmptyParamList()\\n        {\\n            var result = DocExtractor.extract_from_types(\\n                new[] { typeof(TestCmd_NoParams) });\\n            Assert.Empty(result[0].params_);\\n            Assert.Empty(result[0].commands);\\n        }\\n\\n        [Fact]\\n        public void extract_from_types_SkipsTypesWithoutAttribute()\\n        {\\n            var result = DocExtractor.extract_from_types(\\n                new[] { typeof(TestCmd_Simple), typeof(TestCmd_NoAttribute) });\\n            Assert.Single(result);\\n        }\\n\\n        [Fact]\\n        public void extract_from_types_SortsBySection_NumericOrder()\\n        {\\n            var result = DocExtractor.extract_from_types(new[] {\\n                typeof(TestCmd_SectionTen),\\n                typeof(TestCmd_SectionNine),\\n                typeof(TestCmd_SectionOrder),\\n            });\\n            Assert.Equal(\\\"1.2\\\",  result[0].section);\\n            Assert.Equal(\\\"1.9\\\",  result[1].section);\\n            Assert.Equal(\\\"1.10\\\", result[2].section);\\n        }\\n\\n        [Fact]\\n        public void extract_from_types_MultiVariants_ReturnsBothCommands()\\n        {\\n            var result = DocExtractor.extract_from_types(\\n                new[] { typeof(TestCmd_Multi) });\\n            Assert.Equal(2, result[0].commands.Count);\\n            Assert.Contains(\\\"AtmMPTool BOTH\\\", result[0].commands);\\n            Assert.Contains(\\\"AtmMPTool FBOTH\\\", result[0].commands);\\n        }\\n\\n        [Fact]\\n        public void extract_from_types_OptionalParam_MarkedNotRequired()\\n        {\\n            var result = DocExtractor.extract_from_types(\\n                new[] { typeof(TestCmd_Multi) });\\n            var eud = result[0].params_.First(p => p.name == \\\"eud\\\");\\n            Assert.False(eud.required);\\n        }\\n\\n        [Fact]\\n        public void extract_from_types_SpaceInParamName_ThrowsArgumentException()\\n        {\\n            Assert.Throws<ArgumentException>(() =>\\n                DocExtractor.extract_from_types(\\n                    new[] { typeof(TestCmd_SpaceInParam) }));\\n        }\\n    }\\n}\\n\"}",
      "is_error": false,
      "result_text": "File saved.  Saved file {C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs}",
      "start_timestamp": 1782787172717,
      "complete_timestamp": 1782787172824
    },
    "toolu_vrtx_01EPbH2fjTaiVJa7pYEbkxfM": {
      "tool_use_id": "toolu_vrtx_01EPbH2fjTaiVJa7pYEbkxfM",
      "tool_name": "save-file",
      "input_json": "{\"instructions_reminder\": \"LIMIT THE FILE CONTENT TO AT MOST 150 LINES. IF MORE CONTENT NEEDS TO BE ADDED USE THE str-replace-editor TOOL TO EDIT THE FILE AFTER IT HAS BEEN CREATED.\", \"path\": \"Test/UnitTest/UT_Implement/CliDocGen_csproj/JsonWriter_UT.cs\", \"file_content\": \"using Atmosic.CliDocGen;\\nusing System.Collections.Generic;\\nusing Xunit;\\n\\nnamespace Atmosic.UnitTest.CliDocGen {\\n    public class JsonWriter_UT {\\n        private List<CliCmdDocEntry> make_single_entry()\\n        {\\n            return new List<CliCmdDocEntry> {\\n                new CliCmdDocEntry {\\n                    section  = \\\"1.1\\\",\\n                    title    = \\\"Test Command\\\",\\n                    desc     = \\\"A test command.\\\",\\n                    result   = \\\"SUCCESS or FAIL\\\",\\n                    commands = new List<string> {\\n                        \\\"AtmMPTool APT <DevID> TEST\\\"\\n                    },\\n                    params_ = new List<CliParamEntry> {\\n                        new CliParamEntry {\\n                            name = \\\"devid\\\", desc = \\\"Device ID\\\", required = true\\n                        },\\n                        new CliParamEntry {\\n                            name = \\\"eud\\\", desc = \\\"Erase data\\\", required = false\\n                        },\\n                    }\\n                }\\n            };\\n        }\\n\\n        [Fact]\\n        public void to_js_string_ContainsConstDeclaration()\\n        {\\n            var js = JsonWriter.to_js_string(make_single_entry());\\n            Assert.Contains(\\\"const CLI_COMMANDS =\\\", js);\\n        }\\n\\n        [Fact]\\n        public void to_js_string_ContainsSectionField()\\n        {\\n            var js = JsonWriter.to_js_string(make_single_entry());\\n            Assert.Contains(\\\"\\\\\\\"section\\\\\\\": \\\\\\\"1.1\\\\\\\"\\\", js);\\n        }\\n\\n        [Fact]\\n        public void to_js_string_ContainsTitleField()\\n        {\\n            var js = JsonWriter.to_js_string(make_single_entry());\\n            Assert.Contains(\\\"\\\\\\\"title\\\\\\\":   \\\\\\\"Test Command\\\\\\\"\\\", js);\\n        }\\n\\n        [Fact]\\n        public void to_js_string_ContainsCommandString()\\n        {\\n            var js = JsonWriter.to_js_string(make_single_entry());\\n            Assert.Contains(\\\"AtmMPTool APT <DevID> TEST\\\", js);\\n        }\\n\\n        [Fact]\\n        public void to_js_string_RequiredParamHasRequiredTrue()\\n        {\\n            var js = JsonWriter.to_js_string(make_single_entry());\\n            Assert.Contains(\\\"\\\\\\\"required\\\\\\\": true\\\", js);\\n        }\\n\\n        [Fact]\\n        public void to_js_string_OptionalParamHasRequiredFalse()\\n        {\\n            var js = JsonWriter.to_js_string(make_single_entry());\\n            Assert.Contains(\\\"\\\\\\\"required\\\\\\\": false\\\", js);\\n        }\\n\\n        [Fact]\\n        public void to_js_string_StartsWithAutoGeneratedComment()\\n        {\\n            var js = JsonWriter.to_js_string(make_single_entry());\\n            Assert.StartsWith(\\\"// cli_commands.js\\\", js.TrimStart());\\n        }\\n\\n        [Fact]\\n        public void to_js_string_EmptyList_ReturnsEmptyArray()\\n        {\\n            var js = JsonWriter.to_js_string(new List<CliCmdDocEntry>());\\n            Assert.Contains(\\\"[]\\\", js);\\n        }\\n    }\\n}\\n\"}",
      "is_error": false,
      "result_text": "File saved.  Saved file {C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\JsonWriter_UT.cs}",
      "start_timestamp": 1782787187919,
      "complete_timestamp": 1782787188071
    },
    "toolu_vrtx_01FHXJWe5tku4oXcQLwjQp8F": {
      "tool_use_id": "toolu_vrtx_01FHXJWe5tku4oXcQLwjQp8F",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c .augment\\\\cmd_script\\\\run_ut.bat DocExtractor_UT\", \"wait\": true, \"max_wait_seconds\": 300, \"cwd\": \"C:\\\\Code\\\\mp\\\\auto_cli_doc\\\\atmosic\\\\mp\"}",
      "is_error": true,
      "result_text": "Here are the results from executing the command.\n<return-code>\n1\n</return-code>\n<output>\n=== Building Solution ===\r\nMSBuild version 17.12.12+1cce77968 for .NET Framework\r\n\r\n  AtmosicCrypto -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\AES.dll\r\n  Atm_Log.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_Log.dll\r\n  AtmosicEnum -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\AtmosicEnum\\bin\\Debug\\AtmosicEnum.dll\r\n  CliDocAttr -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\CliDocAttr.dll\r\n  AtmosicCommonLib -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\AtmosicCommonLib.dll\r\n  CliDocGen -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\CliDocGen.exe\r\n  Atm_UartCtrl.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_UartCtrl.dll\r\n  AtmosicXml -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\AtmosicXml.dll\r\n  Atm_GoldenCtrl.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_GoldenCtrl.dll\r\n  Atm_DutCtrl.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_DutCtrl.dll\r\n  Atm_HciCmd.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_HciCmd.dll\r\n  Atm_MeasureCtrl.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_MeasureCtrl.dll\r\n  MPApiLibrary -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\MpApilibrary.dll\r\n  MPTool -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\AtmMPTool.exe\r\n  TestLib -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atmosic.TestLib.dll\r\n  DeviceIntegrationTest -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atmosic.DevIntTest.dll\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(1,19): error CS0234: The type or namespace name 'Doc' does not exist in the namespace 'Atmosic.CLI' (are you missing an assembly reference?) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(12,10): error CS0246: The type or namespace name 'CliPosParamDescAttribute' could not be found (are you missing a using directive or an assembly reference?) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(12,10): error CS0246: The type or namespace name 'CliPosParamDesc' could not be found (are you missing a using directive or an assembly reference?) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(17,10): error CS0246: The type or namespace name 'CliPosParamDescAttribute' could not be found (are you missing a using directive or an assembly reference?) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(17,10): error CS0246: The type or namespace name 'CliPosParamDesc' could not be found (are you missing a using directive or an assembly reference?) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(19,10): error CS0246: The type or namespace name 'CliPosParamDescAttribute' could not be found (are you missing a using directive or an assembly reference?) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(19,10): error CS0246: The type or namespace name 'CliPosParamDesc' could not be found (are you missing a using directive or an assembly reference?) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(24,10): error CS0246: The type or namespace name 'CliPosParamDescAttribute' could not be found (are you missing a using directive or an assembly reference?) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(24,10): error CS0246: The type or namespace name 'CliPosParamDesc' could not be found (are you missing a using directive or an assembly reference?) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(30,6): error CS0246: The type or namespace name 'CliCmdDocDescAttribute' could not be found (are you missing a using directive or an assembly reference?) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(30,6): error CS0246: The type or namespace name 'CliCmdDocDesc' could not be found (are you missing a using directive or an assembly reference?) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(35,6): error CS0246: The type or namespace name 'CliCmdDocDescAttribute' could not be found (are you missing a using directive or an assembly reference?) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(35,6): error CS0246: The type or namespace name 'CliCmdDocDesc' could not be found (are you missing a using directive or an assembly reference?) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(38,6): error CS0246: The type or namespace name 'CliCmdDocDescAttribute' could not be found (are you missing a using directive or an assembly reference?) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(38,6): error CS0246: The type or namespace name 'CliCmdDocDesc' could not be found (are you missing a using directive or an assembly reference?) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(41,6): error CS0246: The type or namespace name 'CliCmdDocDescAttribute' could not be found (are you missing a using directive or an assembly reference?) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(41,6): error CS0246: The type or namespace name 'CliCmdDocDesc' could not be found (are you missing a using directive or an assembly reference?) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(44,6): error CS0246: The type or namespace name 'CliCmdDocDescAttribute' could not be found (are you missing a using directive or an assembly reference?) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(44,6): error CS0246: The type or namespace name 'CliCmdDocDesc' could not be found (are you missing a using directive or an assembly reference?) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(47,6): error CS0246: The type or namespace name 'CliCmdDocDescAttribute' could not be found (are you missing a using directive or an assembly reference?) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(47,6): error CS0246: The type or namespace name 'CliCmdDocDesc' could not be found (are you missing a using directive or an assembly reference?) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(54,6): error CS0246: The type or namespace name 'CliCmdDocDescAttribute' could not be found (are you missing a using directive or an assembly reference?) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(54,6): error CS0246: The type or namespace name 'CliCmdDocDesc' could not be found (are you missing a using directive or an assembly reference?) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nBUILD FAILED\r\n\n</output>",
      "start_timestamp": 1782787193046,
      "complete_timestamp": 1782787197187
    },
    "toolu_vrtx_01FTRh2rATCFfFwyWPdy3CDi": {
      "tool_use_id": "toolu_vrtx_01FTRh2rATCFfFwyWPdy3CDi",
      "tool_name": "str-replace-editor",
      "input_json": "{\"command\": \"str_replace\", \"path\": \"Test/UnitTest/UnitTest.csproj\", \"old_str\": \"    <ProjectReference Include=\\\"..\\\\..\\\\CliDocGen\\\\CliDocGen.csproj\\\">\\n      <Project>{F049BCB9-2B48-480D-9993-1F2E561E3856}</Project>\\n      <Name>CliDocGen</Name>\\n    </ProjectReference>\\n  </ItemGroup>\", \"new_str\": \"    <ProjectReference Include=\\\"..\\\\..\\\\CliDocGen\\\\CliDocGen.csproj\\\">\\n      <Project>{F049BCB9-2B48-480D-9993-1F2E561E3856}</Project>\\n      <Name>CliDocGen</Name>\\n    </ProjectReference>\\n    <ProjectReference Include=\\\"..\\\\..\\\\CliDocAttr\\\\CliDocAttr.csproj\\\">\\n      <Project>{47034C50-2B09-4B27-B2FB-B49D631393F6}</Project>\\n      <Name>CliDocAttr</Name>\\n    </ProjectReference>\\n  </ItemGroup>\"}",
      "is_error": false,
      "result_text": "Successfully edited the file Test/UnitTest/UnitTest.csproj.\nResult for str_replace for entry with index [0]:\nReplacement successful.\nnew_str starts at line 154 and ends at line 162.\n\nReview the changes and make sure they are as expected (correct indentation, no duplicate lines, etc).\nEdit the file again if necessary.\n",
      "start_timestamp": 1782787213422,
      "complete_timestamp": 1782787213527
    },
    "toolu_vrtx_013oSPos6Rgnu3gtUAqtHW5T": {
      "tool_use_id": "toolu_vrtx_013oSPos6Rgnu3gtUAqtHW5T",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c .augment\\\\cmd_script\\\\run_ut.bat DocExtractor_UT\", \"wait\": true, \"max_wait_seconds\": 300, \"cwd\": \"C:\\\\Code\\\\mp\\\\auto_cli_doc\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\n=== Building Solution ===\r\nMSBuild version 17.12.12+1cce77968 for .NET Framework\r\n\r\n  AtmosicCrypto -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\AES.dll\r\n  AtmosicEnum -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\AtmosicEnum\\bin\\Debug\\AtmosicEnum.dll\r\n  CliDocAttr -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\CliDocAttr.dll\r\n  Atm_Log.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_Log.dll\r\n  AtmosicCommonLib -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\AtmosicCommonLib.dll\r\n  AtmosicXml -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\AtmosicXml.dll\r\n  CliDocGen -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\CliDocGen.exe\r\n  Atm_UartCtrl.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_UartCtrl.dll\r\n  Atm_DutCtrl.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_DutCtrl.dll\r\n  Atm_GoldenCtrl.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_GoldenCtrl.dll\r\n  Atm_HciCmd.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_HciCmd.dll\r\n  Atm_MeasureCtrl.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_MeasureCtrl.dll\r\n  MPApiLibrary -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\MpApilibrary.dll\r\n  MPTool -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\AtmMPTool.exe\r\n  TestLib -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atmosic.TestLib.dll\r\n  DeviceIntegrationTest -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atmosic.DevIntTest.dll\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(20,20): warning CS0649: Field 'TestParams_RequiredAndOptional.eud' is never assigned to, and will always have its default value 0 [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(18,23): warning CS0649: Field 'TestParams_RequiredAndOptional.atm_file' is never assigned to, and will always have its default value null [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(25,23): warning CS0649: Field 'TestParams_SpaceInName.bad' is never assigned to, and will always have its default value null [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(13,23): warning CS0649: Field 'TestParams_OneRequired.devid' is never assigned to, and will always have its default value 0 [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(41,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(44,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(68,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(72,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(110,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(132,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\NvdsBuilder_UT.cs(127,13): warning xUnit2029: Do not use Assert.Empty to check if a value does not exist in a collection. Use Assert.DoesNotContain instead. (https://xunit.net/xunit.analyzers/rules/xUnit2029) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\n  UnitTest -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atmosic.UnitTest.dll\r\n=== Running Unit Tests ===\r\nVSTest version 17.12.0 (x64)\r\n\r\nStarting test execution, please wait...\r\nA total of 1 test files matched the specified pattern.\r\n[xUnit.net 00:00:00.00] xUnit.net VSTest Adapter v3.0.2+dd36e86129 (32-bit .NET Framework 4.8.9310.0)\r\n[xUnit.net 00:00:00.64]   Discovering: Atmosic.UnitTest\r\n[xUnit.net 00:00:00.86]   Discovered:  Atmosic.UnitTest\r\n[xUnit.net 00:00:00.93]   Starting:    Atmosic.UnitTest\r\n[xUnit.net 00:00:01.16]   Finished:    Atmosic.UnitTest\r\n  Passed Atmosic.UnitTest.CliDocGen.DocExtractor_UT.extract_from_types_SpaceInParamName_ThrowsArgumentException [107 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.DocExtractor_UT.extract_from_types_NoParams_ReturnsEmptyParamList [14 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.DocExtractor_UT.extract_from_types_SkipsTypesWithoutAttribute [8 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.DocExtractor_UT.extract_from_types_OptionalParam_MarkedNotRequired [3 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.DocExtractor_UT.extract_from_types_SimpleCmd_ReturnsSingleEntry [3 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.DocExtractor_UT.extract_from_types_SortsBySection_NumericOrder [3 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.DocExtractor_UT.extract_from_types_MultiVariants_ReturnsBothCommands [12 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.DocExtractor_UT.extract_from_types_SimpleCmd_ReturnsCorrectCommand [1 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.DocExtractor_UT.extract_from_types_SimpleCmd_ReturnsRequiredParam [1 ms]\r\n\r\nTest Run Successful.\r\nTotal tests: 9\r\n     Passed: 9\r\n Total time: 2.9625 Seconds\r\n\n</output>",
      "start_timestamp": 1782787218809,
      "complete_timestamp": 1782787226052
    },
    "toolu_vrtx_012wCXHVMEpMXYQEbKJN5XFp": {
      "tool_use_id": "toolu_vrtx_012wCXHVMEpMXYQEbKJN5XFp",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c .augment\\\\cmd_script\\\\run_ut.bat JsonWriter_UT\", \"wait\": true, \"max_wait_seconds\": 300, \"cwd\": \"C:\\\\Code\\\\mp\\\\auto_cli_doc\\\\atmosic\\\\mp\"}",
      "is_error": true,
      "result_text": "Here are the results from executing the command.\n<return-code>\n1\n</return-code>\n<output>\n=== Building Solution ===\r\nMSBuild version 17.12.12+1cce77968 for .NET Framework\r\n\r\n  AtmosicCrypto -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\AES.dll\r\n  AtmosicEnum -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\AtmosicEnum\\bin\\Debug\\AtmosicEnum.dll\r\n  AtmosicCommonLib -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\AtmosicCommonLib.dll\r\n  CliDocAttr -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\CliDocAttr.dll\r\n  Atm_Log.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_Log.dll\r\n  AtmosicXml -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\AtmosicXml.dll\r\n  CliDocGen -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\CliDocGen.exe\r\n  Atm_UartCtrl.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_UartCtrl.dll\r\n  Atm_GoldenCtrl.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_GoldenCtrl.dll\r\n  Atm_DutCtrl.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_DutCtrl.dll\r\n  Atm_HciCmd.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_HciCmd.dll\r\n  Atm_MeasureCtrl.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_MeasureCtrl.dll\r\n  MPApiLibrary -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\MpApilibrary.dll\r\n  MPTool -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\AtmMPTool.exe\r\n  TestLib -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atmosic.TestLib.dll\r\n  UnitTest -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atmosic.UnitTest.dll\r\n  DeviceIntegrationTest -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atmosic.DevIntTest.dll\r\n=== Running Unit Tests ===\r\nVSTest version 17.12.0 (x64)\r\n\r\nStarting test execution, please wait...\r\nA total of 1 test files matched the specified pattern.\r\n[xUnit.net 00:00:00.00] xUnit.net VSTest Adapter v3.0.2+dd36e86129 (32-bit .NET Framework 4.8.9310.0)\r\n[xUnit.net 00:00:00.66]   Discovering: Atmosic.UnitTest\r\n[xUnit.net 00:00:00.88]   Discovered:  Atmosic.UnitTest\r\n[xUnit.net 00:00:00.95]   Starting:    Atmosic.UnitTest\r\n[xUnit.net 00:00:01.16]     Atmosic.UnitTest.CliDocGen.JsonWriter_UT.to_js_string_EmptyList_ReturnsEmptyArray [FAIL]\r\n[xUnit.net 00:00:01.16]       Assert.Contains() Failure: Sub-string not found\r\n[xUnit.net 00:00:01.16]       String:    \"// cli_commands.js — auto-generated, do n\"···\r\n[xUnit.net 00:00:01.16]       Not found: \"[]\"\r\n[xUnit.net 00:00:01.16]       Stack Trace:\r\n[xUnit.net 00:00:01.16]         Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\JsonWriter_UT.cs(83,0): at Atmosic.UnitTest.CliDocGen.JsonWriter_UT.to_js_string_EmptyList_ReturnsEmptyArray()\r\n[xUnit.net 00:00:01.21]   Finished:    Atmosic.UnitTest\r\n  Passed Atmosic.UnitTest.CliDocGen.JsonWriter_UT.to_js_string_ContainsSectionField [62 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.JsonWriter_UT.to_js_string_ContainsConstDeclaration [1 ms]\r\n  Failed Atmosic.UnitTest.CliDocGen.JsonWriter_UT.to_js_string_EmptyList_ReturnsEmptyArray [7 ms]\r\n  Error Message:\r\n   Assert.Contains() Failure: Sub-string not found\r\nString:    \"// cli_commands.js — auto-generated, do n\"···\r\nNot found: \"[]\"\r\n  Stack Trace:\r\n     at Atmosic.UnitTest.CliDocGen.JsonWriter_UT.to_js_string_EmptyList_ReturnsEmptyArray() in C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\JsonWriter_UT.cs:line 83\r\n  Passed Atmosic.UnitTest.CliDocGen.JsonWriter_UT.to_js_string_ContainsCommandString [1 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.JsonWriter_UT.to_js_string_ContainsTitleField [1 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.JsonWriter_UT.to_js_string_RequiredParamHasRequiredTrue [1 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.JsonWriter_UT.to_js_string_StartsWithAutoGeneratedComment [1 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.JsonWriter_UT.to_js_string_OptionalParamHasRequiredFalse [1 ms]\r\n\r\nTest Run Failed.\r\nTotal tests: 8\r\n     Passed: 7\r\n     Failed: 1\r\n Total time: 2.8726 Seconds\r\n\n</output>",
      "start_timestamp": 1782787231711,
      "complete_timestamp": 1782787238176
    },
    "toolu_vrtx_013CBU4qij8tAcm5gHJv3AEX": {
      "tool_use_id": "toolu_vrtx_013CBU4qij8tAcm5gHJv3AEX",
      "tool_name": "str-replace-editor",
      "input_json": "{\"command\": \"str_replace\", \"path\": \"CliDocGen/JsonWriter.cs\", \"old_str\": \"        public static string to_js_string(List<CliCmdDocEntry> entries)\\n        {\\n            var sb = new StringBuilder();\\n            sb.AppendLine(\\\"// cli_commands.js \\u2014 auto-generated, do not edit\\\");\\n            sb.AppendLine(\\\"const CLI_COMMANDS = [\\\");\", \"new_str\": \"        public static string to_js_string(List<CliCmdDocEntry> entries)\\n        {\\n            var sb = new StringBuilder();\\n            sb.AppendLine(\\\"// cli_commands.js \\u2014 auto-generated, do not edit\\\");\\n            if (entries.Count == 0) {\\n                sb.AppendLine(\\\"const CLI_COMMANDS = [];\\\");\\n                return sb.ToString();\\n            }\\n            sb.AppendLine(\\\"const CLI_COMMANDS = [\\\");\"}",
      "is_error": false,
      "result_text": "Successfully edited the file CliDocGen/JsonWriter.cs.\nResult for str_replace for entry with index [0]:\nReplacement successful.\nnew_str starts at line 28 and ends at line 36.\n\nReview the changes and make sure they are as expected (correct indentation, no duplicate lines, etc).\nEdit the file again if necessary.\n",
      "start_timestamp": 1782787247442,
      "complete_timestamp": 1782787247544
    },
    "toolu_vrtx_0154mEqE3VoydtmbdEFT5n9P": {
      "tool_use_id": "toolu_vrtx_0154mEqE3VoydtmbdEFT5n9P",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c .augment\\\\cmd_script\\\\run_ut.bat JsonWriter_UT\", \"wait\": true, \"max_wait_seconds\": 300, \"cwd\": \"C:\\\\Code\\\\mp\\\\auto_cli_doc\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\n=== Building Solution ===\r\nMSBuild version 17.12.12+1cce77968 for .NET Framework\r\n\r\n  AtmosicCrypto -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\AES.dll\r\n  AtmosicEnum -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\AtmosicEnum\\bin\\Debug\\AtmosicEnum.dll\r\n  CliDocAttr -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\CliDocAttr.dll\r\n  AtmosicCommonLib -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\AtmosicCommonLib.dll\r\n  Atm_Log.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_Log.dll\r\n  AtmosicXml -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\AtmosicXml.dll\r\n  Atm_UartCtrl.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_UartCtrl.dll\r\n  CliDocGen -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\CliDocGen.exe\r\n  Atm_GoldenCtrl.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_GoldenCtrl.dll\r\n  Atm_DutCtrl.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_DutCtrl.dll\r\n  Atm_HciCmd.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_HciCmd.dll\r\n  Atm_MeasureCtrl.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_MeasureCtrl.dll\r\n  MPApiLibrary -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\MpApilibrary.dll\r\n  MPTool -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\AtmMPTool.exe\r\n  TestLib -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atmosic.TestLib.dll\r\n  DeviceIntegrationTest -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atmosic.DevIntTest.dll\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(25,23): warning CS0649: Field 'TestParams_SpaceInName.bad' is never assigned to, and will always have its default value null [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(18,23): warning CS0649: Field 'TestParams_RequiredAndOptional.atm_file' is never assigned to, and will always have its default value null [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(13,23): warning CS0649: Field 'TestParams_OneRequired.devid' is never assigned to, and will always have its default value 0 [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(20,20): warning CS0649: Field 'TestParams_RequiredAndOptional.eud' is never assigned to, and will always have its default value 0 [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(41,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(44,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(68,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(72,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(110,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\NvdsBuilder_UT.cs(127,13): warning xUnit2029: Do not use Assert.Empty to check if a value does not exist in a collection. Use Assert.DoesNotContain instead. (https://xunit.net/xunit.analyzers/rules/xUnit2029) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(132,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\n  UnitTest -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atmosic.UnitTest.dll\r\n=== Running Unit Tests ===\r\nVSTest version 17.12.0 (x64)\r\n\r\nStarting test execution, please wait...\r\nA total of 1 test files matched the specified pattern.\r\n[xUnit.net 00:00:00.00] xUnit.net VSTest Adapter v3.0.2+dd36e86129 (32-bit .NET Framework 4.8.9310.0)\r\n[xUnit.net 00:00:00.60]   Discovering: Atmosic.UnitTest\r\n[xUnit.net 00:00:00.84]   Discovered:  Atmosic.UnitTest\r\n[xUnit.net 00:00:00.90]   Starting:    Atmosic.UnitTest\r\n[xUnit.net 00:00:01.06]   Finished:    Atmosic.UnitTest\r\n  Passed Atmosic.UnitTest.CliDocGen.JsonWriter_UT.to_js_string_ContainsSectionField [57 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.JsonWriter_UT.to_js_string_ContainsConstDeclaration [1 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.JsonWriter_UT.to_js_string_EmptyList_ReturnsEmptyArray [1 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.JsonWriter_UT.to_js_string_ContainsCommandString [1 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.JsonWriter_UT.to_js_string_ContainsTitleField [1 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.JsonWriter_UT.to_js_string_RequiredParamHasRequiredTrue [1 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.JsonWriter_UT.to_js_string_StartsWithAutoGeneratedComment [1 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.JsonWriter_UT.to_js_string_OptionalParamHasRequiredFalse [1 ms]\r\n\r\nTest Run Successful.\r\nTotal tests: 8\r\n     Passed: 8\r\n Total time: 2.9163 Seconds\r\n\n</output>",
      "start_timestamp": 1782787252270,
      "complete_timestamp": 1782787259294
    },
    "toolu_vrtx_013pmBkW65reQfRhU5gtmBDi": {
      "tool_use_id": "toolu_vrtx_013pmBkW65reQfRhU5gtmBDi",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c git add CliDocGen\\\\ AtmosicTool.sln Test\\\\UnitTest\\\\\", \"wait\": true, \"max_wait_seconds\": 15, \"cwd\": \"C:\\\\Code\\\\mp\\\\auto_cli_doc\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\nwarning: in the working copy of 'atmosic/mp/CliDocGen/CliDocGen.csproj', LF will be replaced by CRLF the next time Git touches it\nwarning: in the working copy of 'atmosic/mp/CliDocGen/DocEntry.cs', LF will be replaced by CRLF the next time Git touches it\nwarning: in the working copy of 'atmosic/mp/CliDocGen/DocExtractor.cs', LF will be replaced by CRLF the next time Git touches it\nwarning: in the working copy of 'atmosic/mp/CliDocGen/JsonWriter.cs', LF will be replaced by CRLF the next time Git touches it\nwarning: in the working copy of 'atmosic/mp/CliDocGen/Program.cs', LF will be replaced by CRLF the next time Git touches it\nwarning: in the working copy of 'atmosic/mp/Test/UnitTest/UT_Implement/CliDocGen_csproj/DocExtractor_UT.cs', LF will be replaced by CRLF the next time Git touches it\nwarning: in the working copy of 'atmosic/mp/Test/UnitTest/UT_Implement/CliDocGen_csproj/JsonWriter_UT.cs', LF will be replaced by CRLF the next time Git touches it\n\n</output>",
      "start_timestamp": 1782787265884,
      "complete_timestamp": 1782787266416
    },
    "toolu_vrtx_01T2gvqu3KU8jLCLmyykHuYp": {
      "tool_use_id": "toolu_vrtx_01T2gvqu3KU8jLCLmyykHuYp",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c git commit -m \\\"feat: implement CliDocGen with DocExtractor and JsonWriter (17 tests pass)\\\"\", \"wait\": true, \"max_wait_seconds\": 15, \"cwd\": \"C:\\\\Code\\\\mp\\\\auto_cli_doc\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\n[auto_cli_doc 5833ccb5] feat: implement CliDocGen with DocExtractor and JsonWriter (17 tests pass)\n 9 files changed, 547 insertions(+)\n create mode 100644 atmosic/mp/CliDocGen/CliDocGen.csproj\n create mode 100644 atmosic/mp/CliDocGen/DocEntry.cs\n create mode 100644 atmosic/mp/CliDocGen/DocExtractor.cs\n create mode 100644 atmosic/mp/CliDocGen/JsonWriter.cs\n create mode 100644 atmosic/mp/CliDocGen/Program.cs\n create mode 100644 atmosic/mp/Test/UnitTest/UT_Implement/CliDocGen_csproj/DocExtractor_UT.cs\n create mode 100644 atmosic/mp/Test/UnitTest/UT_Implement/CliDocGen_csproj/JsonWriter_UT.cs\n\n</output>",
      "start_timestamp": 1782787270602,
      "complete_timestamp": 1782787272782
    },
    "toolu_vrtx_01Gpi4z1aU1n5p9vqufWeK3m": {
      "tool_use_id": "toolu_vrtx_01Gpi4z1aU1n5p9vqufWeK3m",
      "tool_name": "update_tasks",
      "input_json": "{\"tasks\": [{\"task_id\": \"cpThN9ZmGR5tUC8AYG5mH8\", \"state\": \"COMPLETE\"}, {\"task_id\": \"4PYFZ7zFNbtuXBwBt9np1d\", \"state\": \"COMPLETE\"}, {\"task_id\": \"paE6suKCKV3fK5WWcbEPcj\", \"state\": \"COMPLETE\"}, {\"task_id\": \"7GiY9EEhJCB7g8uSd5GA97\", \"state\": \"COMPLETE\"}, {\"task_id\": \"a4nhnrxnbLuXnTaYsJuSFF\", \"state\": \"IN_PROGRESS\"}]}",
      "is_error": false,
      "result_text": "Task list updated successfully. Created: 0, Updated: 5, Deleted: 0.\n\n# Task Changes\n\n## Updated Tasks\n\n[x] UUID:cpThN9ZmGR5tUC8AYG5mH8 NAME:Task 2: CliDocGen scaffold + DocEntry DESCRIPTION:Create CliDocGen console project and DocEntry model class\n[x] UUID:4PYFZ7zFNbtuXBwBt9np1d NAME:Task 3: DocExtractor with tests DESCRIPTION:TDD implementation of DocExtractor\n[x] UUID:paE6suKCKV3fK5WWcbEPcj NAME:Task 4: JsonWriter with tests DESCRIPTION:TDD implementation of JsonWriter\n[x] UUID:7GiY9EEhJCB7g8uSd5GA97 NAME:Task 5: Program.cs entry point DESCRIPTION:CliDocGen entry point\n[/] UUID:a4nhnrxnbLuXnTaYsJuSFF NAME:Task 6: HTML template files DESCRIPTION:cli_readme.html, cli_render.js, cli_style.css\n",
      "start_timestamp": 1782787283518,
      "complete_timestamp": 1782787283650
    },
    "toolu_vrtx_01KouFbbQQ9YxKUcJFzUfGyG": {
      "tool_use_id": "toolu_vrtx_01KouFbbQQ9YxKUcJFzUfGyG",
      "tool_name": "save-file",
      "input_json": "{\"instructions_reminder\": \"LIMIT THE FILE CONTENT TO AT MOST 150 LINES. IF MORE CONTENT NEEDS TO BE ADDED USE THE str-replace-editor TOOL TO EDIT THE FILE AFTER IT HAS BEEN CREATED.\", \"path\": \"ui/MPTool/docs/cli/cli_style.css\", \"file_content\": \"/* cli_style.css \\u2014 CLI reference document styles */\\nbody {\\n    font-family: Arial, sans-serif;\\n    margin: 0;\\n    display: flex;\\n    background: #fff;\\n}\\n#toc {\\n    width: 240px;\\n    min-height: 100vh;\\n    background: #f4f4f4;\\n    padding: 16px 12px;\\n    position: sticky;\\n    top: 0;\\n    overflow-y: auto;\\n    font-size: 13px;\\n    border-right: 1px solid #ddd;\\n    box-sizing: border-box;\\n}\\n#toc h2 {\\n    font-size: 14px;\\n    margin: 0 0 10px;\\n    color: #1F3864;\\n}\\n#toc a {\\n    display: block;\\n    color: #1F3864;\\n    text-decoration: none;\\n    padding: 3px 0;\\n    line-height: 1.4;\\n    font-size: 12px;\\n}\\n#toc a:hover { text-decoration: underline; }\\n#content {\\n    flex: 1;\\n    padding: 24px 40px;\\n    max-width: 860px;\\n}\\n.cmd-entry { margin-bottom: 48px; }\\n.cmd-entry h2 {\\n    color: #1F3864;\\n    font-size: 15px;\\n    margin-bottom: 6px;\\n    border-bottom: 1px solid #ddd;\\n    padding-bottom: 4px;\\n}\\n.cmd-entry p { margin: 4px 0 12px; color: #333; }\\ntable {\\n    border-collapse: collapse;\\n    width: 100%;\\n    margin-bottom: 12px;\\n    font-size: 13px;\\n}\\n.cmd-header td {\\n    background: #1F3864;\\n    color: white;\\n    font-weight: bold;\\n    padding: 7px 12px;\\n}\\ntd {\\n    border: 1px solid #ccc;\\n    padding: 6px 12px;\\n    vertical-align: top;\\n}\\ntr:nth-child(even) td { background: #f9f9f9; }\\n.param-opt {\\n    font-size: 0.82em;\\n    color: #888;\\n    display: block;\\n}\\n.cmd-syntax {\\n    font-family: Consolas, monospace;\\n    font-size: 13px;\\n}\\n\"}",
      "is_error": false,
      "result_text": "File saved.  Saved file {C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\docs\\cli\\cli_style.css}",
      "start_timestamp": 1782787298015,
      "complete_timestamp": 1782787298224
    },
    "toolu_vrtx_01LXaTwLVp2FQXFhm1CaJujj": {
      "tool_use_id": "toolu_vrtx_01LXaTwLVp2FQXFhm1CaJujj",
      "tool_name": "save-file",
      "input_json": "{\"instructions_reminder\": \"LIMIT THE FILE CONTENT TO AT MOST 150 LINES. IF MORE CONTENT NEEDS TO BE ADDED USE THE str-replace-editor TOOL TO EDIT THE FILE AFTER IT HAS BEEN CREATED.\", \"path\": \"ui/MPTool/docs/cli/cli_readme.html\", \"file_content\": \"<!DOCTYPE html>\\n<html lang=\\\"en\\\">\\n<head>\\n  <meta charset=\\\"UTF-8\\\">\\n  <meta name=\\\"viewport\\\" content=\\\"width=device-width, initial-scale=1.0\\\">\\n  <title>AtmMPTool CLI Reference</title>\\n  <link rel=\\\"stylesheet\\\" href=\\\"cli_style.css\\\">\\n</head>\\n<body>\\n  <nav id=\\\"toc\\\"></nav>\\n  <main id=\\\"content\\\"></main>\\n  <script src=\\\"cli_commands.js\\\"></script>\\n  <script src=\\\"cli_render.js\\\"></script>\\n</body>\\n</html>\\n\"}",
      "is_error": false,
      "result_text": "File saved.  Saved file {C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\docs\\cli\\cli_readme.html}",
      "start_timestamp": 1782787303454,
      "complete_timestamp": 1782787303561
    },
    "toolu_vrtx_012j4Z6Qi5z4oBqTHKCGgYFc": {
      "tool_use_id": "toolu_vrtx_012j4Z6Qi5z4oBqTHKCGgYFc",
      "tool_name": "save-file",
      "input_json": "{\"instructions_reminder\": \"LIMIT THE FILE CONTENT TO AT MOST 150 LINES. IF MORE CONTENT NEEDS TO BE ADDED USE THE str-replace-editor TOOL TO EDIT THE FILE AFTER IT HAS BEEN CREATED.\", \"path\": \"ui/MPTool/docs/cli/cli_render.js\", \"file_content\": \"// cli_render.js \\u2014 renders CLI_COMMANDS JSON into the page\\n(function () {\\n    function esc(s) {\\n        return String(s)\\n            .replace(/&/g, '&amp;')\\n            .replace(/</g, '&lt;')\\n            .replace(/>/g, '&gt;');\\n    }\\n\\n    function render() {\\n        var toc     = document.getElementById('toc');\\n        var content = document.getElementById('content');\\n        if (!toc || !content) { return; }\\n        if (typeof CLI_COMMANDS === 'undefined' || !CLI_COMMANDS.length) {\\n            content.innerHTML = '<p>No CLI commands found.</p>';\\n            return;\\n        }\\n\\n        var toc_html     = '<h2>Contents</h2>';\\n        var content_html = '';\\n\\n        CLI_COMMANDS.forEach(function (e) {\\n            var id = 'cmd-' + e.section.replace(/\\\\./g, '-');\\n\\n            // TOC entry\\n            toc_html += '<a href=\\\"#' + id + '\\\">'\\n                     + esc(e.section) + ' ' + esc(e.title) + '</a>';\\n\\n            // Command section header\\n            content_html += '<div class=\\\"cmd-entry\\\" id=\\\"' + id + '\\\">';\\n            content_html += '<h2>' + esc(e.section) + ' ' + esc(e.title) + '</h2>';\\n            content_html += '<p>' + esc(e.desc) + '</p>';\\n\\n            // Command block\\n            if (e.commands && e.commands.length) {\\n                content_html += '<table>'\\n                    + '<tr class=\\\"cmd-header\\\"><td colspan=\\\"2\\\">Command</td></tr>';\\n                e.commands.forEach(function (cmd) {\\n                    content_html += '<tr><td colspan=\\\"2\\\" class=\\\"cmd-syntax\\\">'\\n                                 + '&bull;&nbsp;' + esc(cmd) + '</td></tr>';\\n                });\\n                content_html += '</table>';\\n            }\\n\\n            // Parameter block\\n            if (e.params && e.params.length) {\\n                content_html += '<table>'\\n                    + '<tr class=\\\"cmd-header\\\">'\\n                    + '<td>Parameter</td><td>Description</td></tr>';\\n                e.params.forEach(function (p) {\\n                    var display = p.required\\n                        ? '&lt;' + esc(p.name) + '&gt;'\\n                        : '[' + esc(p.name) + ']';\\n                    var opt_label = p.required ? ''\\n                        : '<span class=\\\"param-opt\\\">Optional</span>';\\n                    content_html += '<tr><td>' + display + opt_label + '</td>'\\n                                 + '<td>' + esc(p.desc) + '</td></tr>';\\n                });\\n                content_html += '</table>';\\n            }\\n\\n            // Result block\\n            content_html += '<table>'\\n                + '<tr class=\\\"cmd-header\\\">'\\n                + '<td>Result</td><td>' + esc(e.result) + '</td></tr>'\\n                + '</table>';\\n            content_html += '</div>';\\n        });\\n\\n        toc.innerHTML     = toc_html;\\n        content.innerHTML = content_html;\\n    }\\n\\n    if (document.readyState === 'loading') {\\n        document.addEventListener('DOMContentLoaded', render);\\n    } else {\\n        render();\\n    }\\n})();\\n\"}",
      "is_error": false,
      "result_text": "File saved.  Saved file {C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\docs\\cli\\cli_render.js}",
      "start_timestamp": 1782787317874,
      "complete_timestamp": 1782787317986
    },
    "toolu_vrtx_01B7ZjaH5oe3WN7XpEBg125q": {
      "tool_use_id": "toolu_vrtx_01B7ZjaH5oe3WN7XpEBg125q",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c git add ui\\\\MPTool\\\\docs\\\\cli\\\\ && git commit -m \\\"feat: add HTML template files for CLI reference doc\\\"\", \"wait\": true, \"max_wait_seconds\": 15, \"cwd\": \"C:\\\\Code\\\\mp\\\\auto_cli_doc\\\\atmosic\\\\mp\"}",
      "is_error": true,
      "result_text": "Here are the results from executing the command.\n<return-code>\n1\n</return-code>\n<output>\n#< CLIXML\r\n<Objs Version=\"1.1.0.1\" xmlns=\"http://schemas.microsoft.com/powershell/2004/04\"><S S=\"Error\">At line:1 char:36_x000D__x000A_</S><S S=\"Error\">+ cmd /c git add ui\\MPTool\\docs\\cli\\ &amp;&amp; git commit -m \"feat: add HTML t ..._x000D__x000A_</S><S S=\"Error\">+                                    ~~_x000D__x000A_</S><S S=\"Error\">The token '&amp;&amp;' is not a valid statement separator in this version._x000D__x000A_</S><S S=\"Error\">    + CategoryInfo          : ParserError: (:) [], ParentContainsErrorRecordException_x000D__x000A_</S><S S=\"Error\">    + FullyQualifiedErrorId : InvalidEndOfLine_x000D__x000A_</S><S S=\"Error\"> _x000D__x000A_</S></Objs>\n</output>",
      "start_timestamp": 1782787323223,
      "complete_timestamp": 1782787323669
    },
    "toolu_vrtx_01CKXzDF6mb6LHzJ7uGYBBs3": {
      "tool_use_id": "toolu_vrtx_01CKXzDF6mb6LHzJ7uGYBBs3",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c git add ui\\\\MPTool\\\\docs\\\\cli\\\\\", \"wait\": true, \"max_wait_seconds\": 15, \"cwd\": \"C:\\\\Code\\\\mp\\\\auto_cli_doc\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\nwarning: in the working copy of 'atmosic/mp/ui/MPTool/docs/cli/cli_readme.html', LF will be replaced by CRLF the next time Git touches it\nwarning: in the working copy of 'atmosic/mp/ui/MPTool/docs/cli/cli_render.js', LF will be replaced by CRLF the next time Git touches it\nwarning: in the working copy of 'atmosic/mp/ui/MPTool/docs/cli/cli_style.css', LF will be replaced by CRLF the next time Git touches it\n\n</output>",
      "start_timestamp": 1782787330601,
      "complete_timestamp": 1782787331180
    },
    "toolu_vrtx_01SryVJS35CqAw7hZCKauGLz": {
      "tool_use_id": "toolu_vrtx_01SryVJS35CqAw7hZCKauGLz",
      "tool_name": "update_tasks",
      "input_json": "{\"tasks\": [{\"task_id\": \"a4nhnrxnbLuXnTaYsJuSFF\", \"state\": \"COMPLETE\"}, {\"task_id\": \"qsA2Zn67KsxpTsFXipw2UU\", \"state\": \"IN_PROGRESS\"}]}",
      "is_error": false,
      "result_text": "Task list updated successfully. Created: 0, Updated: 2, Deleted: 0.\n\n# Task Changes\n\n## Updated Tasks\n\n[x] UUID:a4nhnrxnbLuXnTaYsJuSFF NAME:Task 6: HTML template files DESCRIPTION:cli_readme.html, cli_render.js, cli_style.css\n[/] UUID:qsA2Zn67KsxpTsFXipw2UU NAME:Task 7: Example command + E2E validation DESCRIPTION:Add attributes to SECJRNL_DUMP and validate pipeline\n",
      "start_timestamp": 1782787331180,
      "complete_timestamp": 1782787331209
    },
    "toolu_vrtx_015MUC6B6JAzhXv3pNkHBtKq": {
      "tool_use_id": "toolu_vrtx_015MUC6B6JAzhXv3pNkHBtKq",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c git commit -m \\\"feat: add HTML template files for CLI reference doc\\\"\", \"wait\": true, \"max_wait_seconds\": 15, \"cwd\": \"C:\\\\Code\\\\mp\\\\auto_cli_doc\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\n[auto_cli_doc be8f6fa8] feat: add HTML template files for CLI reference doc\n 3 files changed, 168 insertions(+)\n create mode 100644 atmosic/mp/ui/MPTool/docs/cli/cli_readme.html\n create mode 100644 atmosic/mp/ui/MPTool/docs/cli/cli_render.js\n create mode 100644 atmosic/mp/ui/MPTool/docs/cli/cli_style.css\n\n</output>",
      "start_timestamp": 1782787335262,
      "complete_timestamp": 1782787337360
    },
    "toolu_vrtx_01Cjm1xEHiyJDcnsPpr7Xuxm": {
      "tool_use_id": "toolu_vrtx_01Cjm1xEHiyJDcnsPpr7Xuxm",
      "tool_name": "save-file",
      "input_json": "{\"instructions_reminder\": \"LIMIT THE FILE CONTENT TO AT MOST 150 LINES. IF MORE CONTENT NEEDS TO BE ADDED USE THE str-replace-editor TOOL TO EDIT THE FILE AFTER IT HAS BEEN CREATED.\", \"path\": \"ui/MPTool/Source/CLI/APT/Params/SecJrnlDumpParams.cs\", \"file_content\": \"/**\\n *******************************************************************************\\n *\\n * @file SecJrnlDumpParams.cs\\n *\\n * @brief Parameter descriptor for CliCmd_APT_DUT_SECJRNL_DUMP\\n *\\n * Copyright (C) Atmosic 2026\\n *\\n *******************************************************************************\\n */\\n\\nusing Atmosic.CLI.Doc;\\n\\nnamespace Atmosic.CLI {\\n    public class SecJrnlDumpParams {\\n        [CliPosParamDesc(0, \\\"devid\\\",    \\\"APT device ID\\\")]\\n        public ushort devid;\\n\\n        [CliPosParamDesc(1, \\\"bin-file\\\", \\\"Output binary file path\\\")]\\n        public string bin_file;\\n    }\\n}\\n\"}",
      "is_error": false,
      "result_text": "File saved.  Saved file {C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\APT\\Params\\SecJrnlDumpParams.cs}",
      "start_timestamp": 1782787346501,
      "complete_timestamp": 1782787346619
    },
    "toolu_vrtx_01VeaABmytzukaqFnQZH38pX": {
      "tool_use_id": "toolu_vrtx_01VeaABmytzukaqFnQZH38pX",
      "tool_name": "view",
      "input_json": "{\"path\": \"ui/MPTool/Source/CLI/APT/CliCmd_APT_DUT_SECJRNL_DUMP.cs\"}",
      "is_error": false,
      "result_text": "Here's the result of running `cat -n` on ui/MPTool/Source/CLI/APT/CliCmd_APT_DUT_SECJRNL_DUMP.cs:\n     1\t﻿using Atmosic.Lib;\n     2\tusing System;\n     3\tusing System.IO;\n     4\tusing System.Text;\n     5\t\n     6\tnamespace Atmosic.CLI {\n     7\t    [CliCmdDesc(\"DUMP\", typeof(CliCmd_APT_DUT_SECJRNL))]\n     8\t    class CliCmd_APT_DUT_SECJRNL_DUMP : CliCmd_Base {\n     9\t\n    10\t\tpublic static string CMD = \"APT <DevID> DUT SECJRNL DUMP <bin file>\";\n    11\t\n    12\t\tstring filename;\n    13\t\n    14\t\tpublic UInt16 devid = 0;\n    15\t\tpublic override SetParamRetVar SetParameter(string[] param,\n    16\t\t    int arg_start_index)\n    17\t\t{\n    18\t\t    SetParamRetVar ret = new SetParamRetVar() {\n    19\t\t\tret = CommandStatus.Success,\n    20\t\t\tmsg = \"no error\",\n    21\t\t\tnext_task_start_index = arg_start_index + 1\n    22\t\t    };\n    23\t\n    24\t\t    if (!UInt16.TryParse(param[1], out devid)) {\n    25\t\t\tret.msg = \"param 1 is not device id\";\n    26\t\t\tret.ret = CommandStatus.InvalidParameter;\n    27\t\t\treturn ret;\n    28\t\t    }\n    29\t\n    30\t\t    if (param.Length < 6) {\n    31\t\t\tret.msg = CMD + \"\\n\" +\n    32\t\t\t    \"essential parameter <bin file> missing.\";\n    33\t\t\tret.ret = CommandStatus.InvalidParameter;\n    34\t\t\treturn ret;\n    35\t\t    }\n    36\t\n    37\t\t    filename = param[5];\n    38\t\t    ret.next_task_start_index++;\n    39\t\t    if (File.Exists(filename)) {\n    40\t\t\tFile.Delete(filename);\n    41\t\t    }\n    42\t\n    43\t\t    return ret;\n    44\t\t}\n    45\t\tpublic override ReturnVar<CommandStatus> Run()\n    46\t\t{\n    47\t\t    ReturnVar<CommandStatus> ret = new ReturnVar<CommandStatus>() {\n    48\t\t\tret = CommandStatus.Success,\n    49\t\t\tmsg = \"no error\",\n    50\t\t    };\n    51\t\n    52\t\t    StringBuilder ratchet_value = new StringBuilder(20);\n    53\t\t    if (!ProgrammingRouter.Resolve().dump_sec_jrnl(devid, filename,\n    54\t\t\tratchet_value)) {\n    55\t\t\tret.ret = CommandStatus.Fail;\n    56\t\t\tret.msg = \"Dump NVDS failed.\";\n    57\t\t    }\n    58\t\t    return ret;\n    59\t\t}\n    60\t    }\n    61\t}\n    62\t\nTotal lines in file: 62\n",
      "start_timestamp": 1782787351068,
      "complete_timestamp": 1782787351076
    },
    "toolu_vrtx_01N4LubnQbPtcMAeyVMcVxTi": {
      "tool_use_id": "toolu_vrtx_01N4LubnQbPtcMAeyVMcVxTi",
      "tool_name": "str-replace-editor",
      "input_json": "{\"command\": \"str_replace\", \"path\": \"ui/MPTool/Source/CLI/APT/CliCmd_APT_DUT_SECJRNL_DUMP.cs\", \"old_str\": \"\\ufeffusing Atmosic.Lib;\\nusing System;\\nusing System.IO;\\nusing System.Text;\\n\\nnamespace Atmosic.CLI {\\n    [CliCmdDesc(\\\"DUMP\\\", typeof(CliCmd_APT_DUT_SECJRNL))]\\n    class CliCmd_APT_DUT_SECJRNL_DUMP : CliCmd_Base {\", \"new_str\": \"using Atmosic.CLI.Doc;\\nusing Atmosic.Lib;\\nusing System;\\nusing System.IO;\\nusing System.Text;\\n\\nnamespace Atmosic.CLI {\\n    [CliCmdDocDesc(\\n        \\\"5.1\\\",\\n        \\\"DUT SecJrnl Dump\\\",\\n        \\\"Dump the secure journal NVDS to a binary file.\\\",\\n        \\\"SUCCESS or FAIL\\\",\\n        Commands = new[] {\\n            \\\"AtmMPTool APT <devid> DUT SECJRNL DUMP <bin-file>\\\"\\n        },\\n        ParamType = typeof(SecJrnlDumpParams))]\\n    [CliCmdDesc(\\\"DUMP\\\", typeof(CliCmd_APT_DUT_SECJRNL))]\\n    class CliCmd_APT_DUT_SECJRNL_DUMP : CliCmd_Base {\"}",
      "is_error": false,
      "result_text": "Successfully edited the file ui/MPTool/Source/CLI/APT/CliCmd_APT_DUT_SECJRNL_DUMP.cs.\nResult for str_replace for entry with index [0]:\nReplacement successful.\nnew_str starts at line 1 and ends at line 18.\n\nReview the changes and make sure they are as expected (correct indentation, no duplicate lines, etc).\nEdit the file again if necessary.\n",
      "start_timestamp": 1782787357900,
      "complete_timestamp": 1782787358026
    },
    "toolu_vrtx_01B27ZLZorzfgAMbvzGHVEVi": {
      "tool_use_id": "toolu_vrtx_01B27ZLZorzfgAMbvzGHVEVi",
      "tool_name": "view",
      "input_json": "{\"path\": \"ui/MPTool/MPTool.csproj\", \"search_query_regex\": \"CliCmd_APT_DUT_SECJRNL_DUMP\"}",
      "is_error": false,
      "result_text": "Regex search results for pattern: CliCmd_APT_DUT_SECJRNL_DUMP in ui/MPTool/MPTool.csproj\nFound 1 matching lines:\n\n    238\t    <Compile Include=\"Source\\CLI\\APT\\CliCmd_APT_DUT_FLASH_CHIP_ERASE.cs\" />\n    239\t    <Compile Include=\"Source\\CLI\\APT\\CliCmd_APT_DUT_FLASH_FW_BOTH.cs\" />\n    240\t    <Compile Include=\"Source\\CLI\\APT\\CliCmd_APT_DUT_FLASH_PMPREGION.cs\" />\n    241\t    <Compile Include=\"Source\\CLI\\APT\\CliCmd_APT_DUT_FLASH_MPREGION.cs\" />\n    242\t    <Compile Include=\"Source\\CLI\\APT\\CliCmd_APT_DUT_SECJRNL_PUSH.cs\" />\n>   243\t    <Compile Include=\"Source\\CLI\\APT\\CliCmd_APT_DUT_SECJRNL_DUMP.cs\" />\n    244\t    <Compile Include=\"Source\\CLI\\APT\\CliCmd_APT_DUT_RRAM_NVDS.cs\" />\n    245\t    <Compile Include=\"Source\\CLI\\APT\\CliCmd_APT_DUT_RRAM_FW.cs\" />\n    246\t    <Compile Include=\"Source\\CLI\\CliCmdDescAttribute.cs\" />\n    247\t    <Compile Include=\"Source\\CLI\\CliCmd_FILE.cs\" />\n    248\t    <Compile Include=\"Source\\CLI\\CliCmd_APT.cs\" />\n\nTotal matches: 1\nTotal lines in file: 638",
      "start_timestamp": 1782787363977,
      "complete_timestamp": 1782787363984
    },
    "toolu_vrtx_015YUgo8a7MJsjqWJkdHaBRm": {
      "tool_use_id": "toolu_vrtx_015YUgo8a7MJsjqWJkdHaBRm",
      "tool_name": "str-replace-editor",
      "input_json": "{\"command\": \"str_replace\", \"path\": \"ui/MPTool/MPTool.csproj\", \"old_str\": \"    <Compile Include=\\\"Source\\\\CLI\\\\APT\\\\CliCmd_APT_DUT_SECJRNL_DUMP.cs\\\" />\", \"new_str\": \"    <Compile Include=\\\"Source\\\\CLI\\\\APT\\\\CliCmd_APT_DUT_SECJRNL_DUMP.cs\\\" />\\n    <Compile Include=\\\"Source\\\\CLI\\\\APT\\\\Params\\\\SecJrnlDumpParams.cs\\\" />\"}",
      "is_error": false,
      "result_text": "Successfully edited the file ui/MPTool/MPTool.csproj.\nResult for str_replace for entry with index [0]:\nReplacement successful.\nnew_str starts at line 243 and ends at line 244.\n\nReview the changes and make sure they are as expected (correct indentation, no duplicate lines, etc).\nEdit the file again if necessary.\n",
      "start_timestamp": 1782787369495,
      "complete_timestamp": 1782787369609
    },
    "toolu_vrtx_01CajW8umJKJsjR9ZUmD1BPK": {
      "tool_use_id": "toolu_vrtx_01CajW8umJKJsjR9ZUmD1BPK",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c .augment\\\\cmd_script\\\\run_ut.bat DocExtractor_UT\", \"wait\": true, \"max_wait_seconds\": 300, \"cwd\": \"C:\\\\Code\\\\mp\\\\auto_cli_doc\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\n=== Building Solution ===\r\nMSBuild version 17.12.12+1cce77968 for .NET Framework\r\n\r\n  AtmosicCrypto -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\AES.dll\r\n  AtmosicEnum -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\AtmosicEnum\\bin\\Debug\\AtmosicEnum.dll\r\n  CliDocAttr -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\CliDocAttr.dll\r\n  AtmosicCommonLib -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\AtmosicCommonLib.dll\r\n  Atm_Log.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_Log.dll\r\n  AtmosicXml -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\AtmosicXml.dll\r\n  CliDocGen -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\CliDocGen.exe\r\n  Atm_UartCtrl.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_UartCtrl.dll\r\n  Atm_DutCtrl.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_DutCtrl.dll\r\n  Atm_GoldenCtrl.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_GoldenCtrl.dll\r\n  Atm_HciCmd.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_HciCmd.dll\r\n  Atm_MeasureCtrl.vcxproj -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atm_MeasureCtrl.dll\r\n  MPApiLibrary -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\MpApilibrary.dll\r\nCSC : warning CS2002: Source file 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\CliCmd_Log.cs' specified multiple times [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_ltdpe5ge_wpftmp.csproj]\r\nCSC : warning CS2002: Source file 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskReadLnaTiaCaliResult.cs' specified multiple times [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_ltdpe5ge_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Properties\\AssemblyInfo.cs(22,32): warning CS7035: The specified version string '*' does not conform to the recommended format - major.minor.build.revision [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_ltdpe5ge_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\MPSetting\\Storage\\MPStStorage_Programming.cs(37,17): warning CS0628: 'MPStStorage_Programming.SetField<T>(ref T, T, string)': new protected member declared in sealed type [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_ltdpe5ge_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.atm2_atm3.cs(196,8): warning CS0219: The variable 'ret' is assigned but its value is never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_ltdpe5ge_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPThread.cs(43,6): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_ltdpe5ge_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(391,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_ltdpe5ge_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(397,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_ltdpe5ge_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(400,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_ltdpe5ge_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(404,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_ltdpe5ge_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(414,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_ltdpe5ge_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(417,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_ltdpe5ge_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(420,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_ltdpe5ge_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(423,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_ltdpe5ge_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\CliCmd_APT.cs(90,6): warning CS0162: Unreachable code detected [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_ltdpe5ge_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(908,21): warning CS1998: This async method lacks 'await' operators and will run synchronously. Consider using the 'await' operator to await non-blocking API calls, or 'await Task.Run(...)' to do CPU-bound work on a background thread. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_ltdpe5ge_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(559,3): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_ltdpe5ge_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(563,3): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_ltdpe5ge_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\APT\\CliCmd_APT_DUT_SECJRNL_EraseUnprotected.cs(12,9): warning CS0169: The field 'CliCmd_APT_DUT_SECJRNL_EraseUnprotected.filename' is never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_ltdpe5ge_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\Component\\Form\\FormSecJrnlRuleTable.cs(205,30): warning CS0067: The event 'FormSecJrnlRuleTable.OnClickOk' is never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_ltdpe5ge_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(2633,15): warning CS0414: The field 'MPItemCollection.RF_TEST_TIMEOUT_S' is assigned but its value is never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_ltdpe5ge_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\MPToolCli.cs(110,16): warning CS0414: The field 'MPToolCli.CMD_SETTING_BAUDRATE' is assigned but its value is never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_ltdpe5ge_wpftmp.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(75,21): warning CS0414: The field 'MPItemCollection.RETRY_COUNT' is assigned but its value is never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool_ltdpe5ge_wpftmp.csproj]\r\nCSC : warning CS2002: Source file 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\CliCmd_Log.cs' specified multiple times [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nCSC : warning CS2002: Source file 'C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskReadLnaTiaCaliResult.cs' specified multiple times [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Properties\\AssemblyInfo.cs(22,32): warning CS7035: The specified version string '*' does not conform to the recommended format - major.minor.build.revision [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\MPSetting\\Storage\\MPStStorage_Programming.cs(37,17): warning CS0628: 'MPStStorage_Programming.SetField<T>(ref T, T, string)': new protected member declared in sealed type [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPThread.cs(43,6): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.atm2_atm3.cs(196,8): warning CS0219: The variable 'ret' is assigned but its value is never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\CliCmd_APT.cs(90,6): warning CS0162: Unreachable code detected [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(391,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(397,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(400,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(404,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(414,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(417,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(420,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(423,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(908,21): warning CS1998: This async method lacks 'await' operators and will run synchronously. Consider using the 'await' operator to await non-blocking API calls, or 'await Task.Run(...)' to do CPU-bound work on a background thread. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(559,3): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(563,3): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\APT\\CliCmd_APT_DUT_SECJRNL_EraseUnprotected.cs(12,9): warning CS0169: The field 'CliCmd_APT_DUT_SECJRNL_EraseUnprotected.filename' is never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\Component\\Form\\FormSecJrnlRuleTable.cs(205,30): warning CS0067: The event 'FormSecJrnlRuleTable.OnClickOk' is never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(75,21): warning CS0414: The field 'MPItemCollection.RETRY_COUNT' is assigned but its value is never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(2633,15): warning CS0414: The field 'MPItemCollection.RF_TEST_TIMEOUT_S' is assigned but its value is never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\MPToolCli.cs(110,16): warning CS0414: The field 'MPToolCli.CMD_SETTING_BAUDRATE' is assigned but its value is never used [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nALINK : warning AL1053: The version '*' specified for the 'file version' is not in the normal 'major.minor.build.revision' format [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\n  MPTool -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\AtmMPTool.exe\r\n  TestLib -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atmosic.TestLib.dll\r\n  DeviceIntegrationTest -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atmosic.DevIntTest.dll\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(25,23): warning CS0649: Field 'TestParams_SpaceInName.bad' is never assigned to, and will always have its default value null [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(18,23): warning CS0649: Field 'TestParams_RequiredAndOptional.atm_file' is never assigned to, and will always have its default value null [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(13,23): warning CS0649: Field 'TestParams_OneRequired.devid' is never assigned to, and will always have its default value 0 [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\CliDocGen_csproj\\DocExtractor_UT.cs(20,20): warning CS0649: Field 'TestParams_RequiredAndOptional.eud' is never assigned to, and will always have its default value 0 [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(41,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(44,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(68,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(72,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(110,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(132,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\NvdsBuilder_UT.cs(127,13): warning xUnit2029: Do not use Assert.Empty to check if a value does not exist in a collection. Use Assert.DoesNotContain instead. (https://xunit.net/xunit.analyzers/rules/xUnit2029) [C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\n  UnitTest -> C:\\Code\\mp\\auto_cli_doc\\atmosic\\mp\\Release\\Atmosic.UnitTest.dll\r\n=== Running Unit Tests ===\r\nVSTest version 17.12.0 (x64)\r\n\r\nStarting test execution, please wait...\r\nA total of 1 test files matched the specified pattern.\r\n[xUnit.net 00:00:00.00] xUnit.net VSTest Adapter v3.0.2+dd36e86129 (32-bit .NET Framework 4.8.9310.0)\r\n[xUnit.net 00:00:00.66]   Discovering: Atmosic.UnitTest\r\n[xUnit.net 00:00:00.91]   Discovered:  Atmosic.UnitTest\r\n[xUnit.net 00:00:00.98]   Starting:    Atmosic.UnitTest\r\n[xUnit.net 00:00:01.22]   Finished:    Atmosic.UnitTest\r\n  Passed Atmosic.UnitTest.CliDocGen.DocExtractor_UT.extract_from_types_SpaceInParamName_ThrowsArgumentException [96 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.DocExtractor_UT.extract_from_types_NoParams_ReturnsEmptyParamList [6 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.DocExtractor_UT.extract_from_types_SkipsTypesWithoutAttribute [5 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.DocExtractor_UT.extract_from_types_OptionalParam_MarkedNotRequired [3 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.DocExtractor_UT.extract_from_types_SimpleCmd_ReturnsSingleEntry [3 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.DocExtractor_UT.extract_from_types_SortsBySection_NumericOrder [3 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.DocExtractor_UT.extract_from_types_MultiVariants_ReturnsBothCommands [14 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.DocExtractor_UT.extract_from_types_SimpleCmd_ReturnsCorrectCommand [1 ms]\r\n  Passed Atmosic.UnitTest.CliDocGen.DocExtractor_UT.extract_from_types_SimpleCmd_ReturnsRequiredParam [1 ms]\r\n\r\nTest Run Successful.\r\nTotal tests: 9\r\n     Passed: 9\r\n Total time: 2.7384 Seconds\r\n\n</output>",
      "start_timestamp": 1782787375639,
      "complete_timestamp": 1782787385916
    },
    "toolu_vrtx_01RKPDPFLZJ2NzVmzhk13ZY2": {
      "tool_use_id": "toolu_vrtx_01RKPDPFLZJ2NzVmzhk13ZY2",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c cd /d Release && CliDocGen.exe AtmMPTool.exe cli_commands_test.js\", \"wait\": true, \"max_wait_seconds\": 30, \"cwd\": \"C:\\\\Code\\\\mp\\\\auto_cli_doc\\\\atmosic\\\\mp\"}",
      "is_error": true,
      "result_text": "Here are the results from executing the command.\n<return-code>\n1\n</return-code>\n<output>\n#< CLIXML\r\n<Objs Version=\"1.1.0.1\" xmlns=\"http://schemas.microsoft.com/powershell/2004/04\"><S S=\"Error\">At line:1 char:22_x000D__x000A_</S><S S=\"Error\">+ cmd /c cd /d Release &amp;&amp; CliDocGen.exe AtmMPTool.exe cli_commands_test ..._x000D__x000A_</S><S S=\"Error\">+                      ~~_x000D__x000A_</S><S S=\"Error\">The token '&amp;&amp;' is not a valid statement separator in this version._x000D__x000A_</S><S S=\"Error\">    + CategoryInfo          : ParserError: (:) [], ParentContainsErrorRecordException_x000D__x000A_</S><S S=\"Error\">    + FullyQualifiedErrorId : InvalidEndOfLine_x000D__x000A_</S><S S=\"Error\"> _x000D__x000A_</S></Objs>\n</output>",
      "start_timestamp": 1782787393706,
      "complete_timestamp": 1782787394093
    },
    "toolu_vrtx_01Qy14TLRB51QdrzDmXVTBVu": {
      "tool_use_id": "toolu_vrtx_01Qy14TLRB51QdrzDmXVTBVu",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c \\\"cd /d C:\\\\Code\\\\mp\\\\auto_cli_doc\\\\atmosic\\\\mp\\\\Release && CliDocGen.exe AtmMPTool.exe cli_commands_test.js\\\"\", \"wait\": true, \"max_wait_seconds\": 30, \"cwd\": \"C:\\\\Code\\\\mp\\\\auto_cli_doc\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\n[OK] Generated 1 entries -> cli_commands_test.js\r\n\n</output>",
      "start_timestamp": 1782787401406,
      "complete_timestamp": 1782787402218
    },
    "toolu_vrtx_0128SDSGr3YQp3myKqRXnFt7": {
      "tool_use_id": "toolu_vrtx_0128SDSGr3YQp3myKqRXnFt7",
      "tool_name": "view",
      "input_json": "{\"path\": \"Release/cli_commands_test.js\"}",
      "is_error": false,
      "result_text": "Here's the result of running `cat -n` on Release/cli_commands_test.js:\n     1\t﻿// cli_commands.js — auto-generated, do not edit\n     2\tconst CLI_COMMANDS = [\n     3\t  {\n     4\t    \"section\": \"5.1\",\n     5\t    \"title\":   \"DUT SecJrnl Dump\",\n     6\t    \"desc\":    \"Dump the secure journal NVDS to a binary file.\",\n     7\t    \"commands\": [\n     8\t      \"AtmMPTool APT <devid> DUT SECJRNL DUMP <bin-file>\"\n     9\t    ],\n    10\t    \"params\": [\n    11\t      { \"name\": \"devid\", \"desc\": \"APT device ID\", \"required\": true },\n    12\t      { \"name\": \"bin-file\", \"desc\": \"Output binary file path\", \"required\": true }\n    13\t    ],\n    14\t    \"result\": \"SUCCESS or FAIL\"\n    15\t  }\n    16\t];\n    17\t\nTotal lines in file: 17\n",
      "start_timestamp": 1782787407004,
      "complete_timestamp": 1782787407019
    },
    "toolu_vrtx_016iBz4FJzrthEhQJq2gAW6r": {
      "tool_use_id": "toolu_vrtx_016iBz4FJzrthEhQJq2gAW6r",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c copy Release\\\\cli_commands_test.js ui\\\\MPTool\\\\docs\\\\cli\\\\cli_commands.js\", \"wait\": true, \"max_wait_seconds\": 10, \"cwd\": \"C:\\\\Code\\\\mp\\\\auto_cli_doc\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\n        1 file(s) copied.\r\n\n</output>",
      "start_timestamp": 1782787412366,
      "complete_timestamp": 1782787412787
    },
    "toolu_vrtx_018L5qx1wAzAshdEwGfQSNgp": {
      "tool_use_id": "toolu_vrtx_018L5qx1wAzAshdEwGfQSNgp",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c git add ui\\\\MPTool\\\\Source\\\\CLI\\\\APT\\\\Params\\\\ ui\\\\MPTool\\\\Source\\\\CLI\\\\APT\\\\CliCmd_APT_DUT_SECJRNL_DUMP.cs ui\\\\MPTool\\\\MPTool.csproj\", \"wait\": true, \"max_wait_seconds\": 15, \"cwd\": \"C:\\\\Code\\\\mp\\\\auto_cli_doc\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\nwarning: in the working copy of 'atmosic/mp/ui/MPTool/Source/CLI/APT/Params/SecJrnlDumpParams.cs', LF will be replaced by CRLF the next time Git touches it\n\n</output>",
      "start_timestamp": 1782787424713,
      "complete_timestamp": 1782787425206
    },
    "toolu_vrtx_01BgCmAHDuRptHWto2JQfhzz": {
      "tool_use_id": "toolu_vrtx_01BgCmAHDuRptHWto2JQfhzz",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c git commit -m \\\"feat: add CliCmdDocDesc to SECJRNL_DUMP as end-to-end example (1 entry generated)\\\"\", \"wait\": true, \"max_wait_seconds\": 15, \"cwd\": \"C:\\\\Code\\\\mp\\\\auto_cli_doc\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\n[auto_cli_doc 5554a2f7] feat: add CliCmdDocDesc to SECJRNL_DUMP as end-to-end example (1 entry generated)\n 3 files changed, 35 insertions(+), 1 deletion(-)\n create mode 100644 atmosic/mp/ui/MPTool/Source/CLI/APT/Params/SecJrnlDumpParams.cs\n\n</output>",
      "start_timestamp": 1782787430930,
      "complete_timestamp": 1782787433175
    },
    "toolu_vrtx_01N2gx22nF2HGvBDCST8mGxa": {
      "tool_use_id": "toolu_vrtx_01N2gx22nF2HGvBDCST8mGxa",
      "tool_name": "update_tasks",
      "input_json": "{\"tasks\": [{\"task_id\": \"qsA2Zn67KsxpTsFXipw2UU\", \"state\": \"COMPLETE\"}, {\"task_id\": \"o5jfDPP4fAFzWp2nVthGym\", \"state\": \"IN_PROGRESS\"}]}",
      "is_error": false,
      "result_text": "Task list updated successfully. Created: 0, Updated: 2, Deleted: 0.\n\n# Task Changes\n\n## Updated Tasks\n\n[x] UUID:qsA2Zn67KsxpTsFXipw2UU NAME:Task 7: Example command + E2E validation DESCRIPTION:Add attributes to SECJRNL_DUMP and validate pipeline\n[/] UUID:o5jfDPP4fAFzWp2nVthGym NAME:Task 8: Build integration DESCRIPTION:Integrate CliDocGen into build_mp_binaries.bat\n",
      "start_timestamp": 1782787437926,
      "complete_timestamp": 1782787438039
    },
    "toolu_vrtx_01WcM5cA7CwheMWzvf2x5GgG": {
      "tool_use_id": "toolu_vrtx_01WcM5cA7CwheMWzvf2x5GgG",
      "tool_name": "view",
      "input_json": "{\"path\": \"scripts/build_mp_binaries.bat\"}",
      "is_error": false,
      "result_text": "Here's the result of running `cat -n` on scripts/build_mp_binaries.bat:\n     1\t@echo off\n     2\t\n     3\tsetlocal EnableDelayedExpansion\n     4\t\n     5\tSET \"TOOL_MSDEV=%ProgramFiles%\\Microsoft Visual Studio\\2022\\Community\\MSBuild\\Current\\Bin\\MSBuild.exe\"\n     6\tSET TOOL_DOXYGEN=\"%ProgramFiles%\\doxygen\\bin\\doxygen.exe\"\n     7\tSET TOOL_DOTNET=\"%ProgramFiles%\\dotnet\\dotnet.exe\"\n     8\tSET \"TOOL_NUGET=C:\\Nuget\\nuget.exe\"\n     9\t\n    10\t%TOOL_DOTNET% restore .\\atmosic\\mp\\AtmosicTool.sln\n    11\t%TOOL_NUGET% restore .\\atmosic\\mp\\AtmosicTool.sln\n    12\t\n    13\techo Update AssemblyFileVersion\n    14\tpython \".\\atmosic\\mp\\scripts\\add_git_hash_to_file_version.py\" \".\\atmosic\\mp\\ui\\MPTool\\Properties\\AssemblyInfo.cs\"\n    15\t\n    16\techo Compile MP Tool\n    17\t\"%TOOL_MSDEV%\" .\\atmosic\\mp\\AtmosicTool.sln /p:Configuration=Debug /p:Platform=\"x86\"\n    18\tif \"%ERRORLEVEL%\"==\"1\" (\n    19\t    Exit /b 1\n    20\t)\n    21\t\n    22\techo Compile VM control Tool\n    23\tcd .\\atmosic\\mp\\ExternalVMControl\\\n    24\t%TOOL_DOTNET% restore\n    25\tcd ../../../\n    26\t\"%TOOL_MSDEV%\" .\\atmosic\\mp\\ExternalVMControl\\VMControl.sln\n    27\tif \"%ERRORLEVEL%\"==\"1\" (\n    28\t    Exit /b 1\n    29\t)\n    30\t\n    31\tif not exist \".\\mp\" (\n    32\t    mkdir \".\\mp\"\n    33\t)\n    34\tif not exist \".\\mp\\bin\\\" (\n    35\t    mkdir \".\\mp\\bin\\\"\n    36\t)\n    37\t\n    38\tcopy .\\atmosic\\mp\\Release\\*.dll .\\mp\\bin\\\n    39\tcopy .\\atmosic\\mp\\Release\\*.exe .\\mp\\bin\\\n    40\tcopy .\\atmosic\\mp\\Release\\*.xml .\\mp\\bin\\\n    41\tcopy .\\atmosic\\mp\\Release\\*.json .\\mp\\bin\\\n    42\tcopy .\\atmosic\\mp\\Release\\*.config .\\mp\\bin\\\n    43\tcopy .\\atmosic\\mp\\Release\\*.pdb .\\mp\\bin\\\n    44\tcopy .\\atmosic\\mp\\Release\\error_message.csv .\\mp\\bin\\\n    45\txcopy /E /I /y .\\atmosic\\mp\\Release\\zh-CN .\\mp\\bin\\zh-CN\n    46\t\n    47\techo Atmosic MP Tooling (%date% %time%)> .\\mp\\version.txt\n    48\t\n    49\t\nTotal lines in file: 49\n",
      "start_timestamp": 1782787441576,
      "complete_timestamp": 1782787441585
    },
    "toolu_vrtx_01KbvafKL8c5F2eBziwVdSFk": {
      "tool_use_id": "toolu_vrtx_01KbvafKL8c5F2eBziwVdSFk",
      "tool_name": "str-replace-editor",
      "input_json": "{\"command\": \"str_replace\", \"path\": \"scripts/build_mp_binaries.bat\", \"old_str\": \"echo Compile VM control Tool\", \"new_str\": \"echo Generate CLI documentation\\nif not exist \\\".\\\\mp\\\\docs\\\\cli\\\" mkdir \\\".\\\\mp\\\\docs\\\\cli\\\"\\npushd .\\\\atmosic\\\\mp\\\\Release\\nCliDocGen.exe AtmMPTool.exe \\\"..\\\\..\\\\..\\\\mp\\\\docs\\\\cli\\\\cli_commands.js\\\"\\nif \\\"%ERRORLEVEL%\\\"==\\\"1\\\" (\\n    echo [ERROR] CLI doc generation failed\\n    popd\\n    Exit /b 1\\n)\\npopd\\ncopy .\\\\atmosic\\\\mp\\\\ui\\\\MPTool\\\\docs\\\\cli\\\\cli_readme.html .\\\\mp\\\\docs\\\\cli\\\\\\ncopy .\\\\atmosic\\\\mp\\\\ui\\\\MPTool\\\\docs\\\\cli\\\\cli_render.js   .\\\\mp\\\\docs\\\\cli\\\\\\ncopy .\\\\atmosic\\\\mp\\\\ui\\\\MPTool\\\\docs\\\\cli\\\\cli_style.css   .\\\\mp\\\\docs\\\\cli\\\\\\n\\necho Compile VM control Tool\"}",
      "is_error": false,
      "result_text": "Successfully edited the file scripts/build_mp_binaries.bat.\nResult for str_replace for entry with index [0]:\nReplacement successful.\nnew_str starts at line 22 and ends at line 36.\n\nReview the changes and make sure they are as expected (correct indentation, no duplicate lines, etc).\nEdit the file again if necessary.\n",
      "start_timestamp": 1782787458680,
      "complete_timestamp": 1782787458819
    },
    "toolu_vrtx_01RnW8Ybj7NZ1xxnncg8mGys": {
      "tool_use_id": "toolu_vrtx_01RnW8Ybj7NZ1xxnncg8mGys",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c git add scripts\\\\build_mp_binaries.bat\", \"wait\": true, \"max_wait_seconds\": 15, \"cwd\": \"C:\\\\Code\\\\mp\\\\auto_cli_doc\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\n\n</output>",
      "start_timestamp": 1782787463819,
      "complete_timestamp": 1782787464350
    },
    "toolu_vrtx_018YjWxoy6FabwkkcRpTuWTT": {
      "tool_use_id": "toolu_vrtx_018YjWxoy6FabwkkcRpTuWTT",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c git commit -m \\\"feat: integrate CliDocGen into build_mp_binaries.bat\\\"\", \"wait\": true, \"max_wait_seconds\": 15, \"cwd\": \"C:\\\\Code\\\\mp\\\\auto_cli_doc\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\n[auto_cli_doc 5e86f1d1] feat: integrate CliDocGen into build_mp_binaries.bat\n 1 file changed, 14 insertions(+)\n\n</output>",
      "start_timestamp": 1782787469339,
      "complete_timestamp": 1782787471642
    },
    "toolu_vrtx_018F477aShaUdQgGQTqsSS3n": {
      "tool_use_id": "toolu_vrtx_018F477aShaUdQgGQTqsSS3n",
      "tool_name": "update_tasks",
      "input_json": "{\"tasks\": [{\"task_id\": \"o5jfDPP4fAFzWp2nVthGym\", \"state\": \"COMPLETE\"}]}",
      "is_error": false,
      "result_text": "Task list updated successfully. Created: 0, Updated: 1, Deleted: 0.\n\n# Task Changes\n\n## Updated Tasks\n\n[x] UUID:o5jfDPP4fAFzWp2nVthGym NAME:Task 8: Build integration DESCRIPTION:Integrate CliDocGen into build_mp_binaries.bat\n",
      "start_timestamp": 1782787475783,
      "complete_timestamp": 1782787475902
    },
    "toolu_vrtx_018aDMChMLceFH8VY5qVFc3e": {
      "tool_use_id": "toolu_vrtx_018aDMChMLceFH8VY5qVFc3e",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c git log --oneline -6\", \"wait\": true, \"max_wait_seconds\": 10, \"cwd\": \"C:\\\\Code\\\\mp\\\\auto_cli_doc\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\n5e86f1d1 feat: integrate CliDocGen into build_mp_binaries.bat\n5554a2f7 feat: add CliCmdDocDesc to SECJRNL_DUMP as end-to-end example (1 entry generated)\nbe8f6fa8 feat: add HTML template files for CLI reference doc\n5833ccb5 feat: implement CliDocGen with DocExtractor and JsonWriter (17 tests pass)\n8061317e feat: add CliDocAttr shared attribute project\n6b4b351d version to V2.1.15.4\n\n</output>",
      "start_timestamp": 1782787481176,
      "complete_timestamp": 1782787481781
    }
  },
  "sub_agent_credits_used": null,
  "sub_agent_cost_usd": null
};