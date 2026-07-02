window.__SESSION_DATA__ = {
  "exchanges": [
    {
      "human_input": {
        "origin_input": "2",
        "warp_input": "2",
        "current_message_tokens": 0
      },
      "tool_use_result_ids": null,
      "tool_use_ask_ids": [
        "toolu_vrtx_01Aq8J2L1GDMPFaRrhmcFmhc"
      ],
      "assistant_output": {
        "output_text": "",
        "thinking": "The user wants Inline Execution. I need to use the executing-plans skill. Let me read it first.",
        "assistant_response_tokens": 109
      },
      "token_usage": {
        "input_tokens": 3,
        "output_tokens": 109,
        "cache_read_input_tokens": 76411,
        "cache_creation_input_tokens": 289,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 34638,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 0,
        "assistant_response_tokens": 109,
        "max_output_tokens": 32768,
        "credits_consumed": 42
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:42:32.430Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01Aq8J2L1GDMPFaRrhmcFmhc"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01QbYQZVRD3StwJFiy7wYXHD",
        "toolu_vrtx_01EgUMgaqnFEHjYY6h8T1hT8",
        "toolu_vrtx_01NHpepei6wNL5nV2uQ2sKMs"
      ],
      "assistant_output": {
        "output_text": "I'm using the executing-plans skill to implement this plan.\n",
        "thinking": "I'm using the executing-plans skill to implement this plan.\n\nFirst, let me read the plan file again to review it critically before proceeding.\n\nLet me also read the impl_static_function.md and impl_class_function.md skills since I'll be creating a new static class and modifying existing class methods.",
        "assistant_response_tokens": 261
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 261,
        "cache_read_input_tokens": 76700,
        "cache_creation_input_tokens": 987,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 34664,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 1029,
        "assistant_response_tokens": 261,
        "max_output_tokens": 32768,
        "credits_consumed": 50
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:42:38.540Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01QbYQZVRD3StwJFiy7wYXHD",
        "toolu_vrtx_01EgUMgaqnFEHjYY6h8T1hT8",
        "toolu_vrtx_01NHpepei6wNL5nV2uQ2sKMs"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01Dn9W3oDPizf41pjZC5m61n"
      ],
      "assistant_output": {
        "output_text": "計畫審查完成，無疑慮。開始執行。\n\n---\n\n## Task 1：實作 `FtdiLock.cs`（TDD）\n",
        "thinking": "The plan looks good. Let me check one thing - the `impl_static_function` skill says to use DIMgr for static functions, but in our case `FtdiLock.acquire()` is a static method that wraps a Named Mutex. \n\nThe concern is: can `FtdiLock.acquire()` be tested without DIMgr? Yes - because the mutex is real and the tests work with real mutex semantics. No need to mock FtdiLock itself (it's the thing being tested).\n\nBut wait - when `FtdiLock.acquire()` is called from `ftd2xx_process()` in unit tests, it will actually try to acquire a real named mutex. \n\nThis is fine as long as no other test holds the mutex simultaneously. Since unit tests run sequentially within a class and the mutex is always released via the `using` statement, there shouldn't be any contention issues.\n\nActually, the `impl_static_function` skill doesn't apply here - that's about calls made from production code to other static functions, but `FtdiLock` is the new production code being called, not a dependency. Same with `impl_class_function` - we're not adding P/Invoke inside a class method, we're adding a class that wraps a mutex.\n\nThe plan is solid. Let me move forward with the task.",
        "assistant_response_tokens": 698
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 698,
        "cache_read_input_tokens": 77687,
        "cache_creation_input_tokens": 6869,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 35771,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 5944,
        "assistant_response_tokens": 698,
        "max_output_tokens": 32768,
        "credits_consumed": 96
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:42:54.250Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01Dn9W3oDPizf41pjZC5m61n"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_011iZnHwsAmYuw1bmQPz4M3M"
      ],
      "assistant_output": {
        "output_text": "**Step 1：先寫失敗的 UT**\n",
        "thinking": null,
        "assistant_response_tokens": 1055
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 1055,
        "cache_read_input_tokens": 84556,
        "cache_creation_input_tokens": 1041,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 41882,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 188,
        "assistant_response_tokens": 1055,
        "max_output_tokens": 32768,
        "credits_consumed": 73
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:43:12.592Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_011iZnHwsAmYuw1bmQPz4M3M"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01KkHEgaWY2S1Ap6juzW7HoP"
      ],
      "assistant_output": {
        "output_text": "**Step 2：執行 UT，確認 Red**\n",
        "thinking": null,
        "assistant_response_tokens": 164
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 164,
        "cache_read_input_tokens": 85597,
        "cache_creation_input_tokens": 1127,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 43273,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 43,
        "assistant_response_tokens": 164,
        "max_output_tokens": 32768,
        "credits_consumed": 52
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:43:18.672Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01KkHEgaWY2S1Ap6juzW7HoP"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01BZECweFtkp2rj4zVj5L1nd"
      ],
      "assistant_output": {
        "output_text": "Build 成功但 test 找不到 — 可能是 csproj 用 explicit includes，新檔案沒被編譯到。先確認：\n",
        "thinking": "The build succeeded, but the tests didn't find `FtdiLock_UT` because `FtdiLock` class doesn't exist yet. However, the test filter didn't fail with a compilation error - it just says \"no test matches\". That's because the UT file references `FtdiLock` class which doesn't exist, but the build still succeeded? Wait...\n\nLooking at the output - the build succeeded and all DLLs are built. But `FtdiLock_UT.cs` references `FtdiLock` which doesn't exist. This should cause a compilation error... But the build succeeded.\n\nWait - maybe the build succeeded with warnings but there's a compilation error I'm missing? Actually looking at the output again: \"UnitTest -> ... Atmosic.UnitTest.dll\" - the UnitTest project built successfully, but then \"No test matches the given testcase filter `FullyQualifiedName~FtdiLock_UT`\".\nThis is the expected \"Red\" state - the test class doesn't exist so no tests are found. The mystery is why the build succeeded when the test file references a non-existent class. Either the new test file wasn't included in the project file, or the csproj has wildcard includes that I need to check. I also need to add `FtdiLock_UT.cs` to the project file if it uses explicit includes rather than wildcards.",
        "assistant_response_tokens": 851
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 851,
        "cache_read_input_tokens": 86724,
        "cache_creation_input_tokens": 7716,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 43382,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 6693,
        "assistant_response_tokens": 851,
        "max_output_tokens": 32768,
        "credits_consumed": 109
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:43:54.024Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01BZECweFtkp2rj4zVj5L1nd"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01PQaC19knPYocPV4XT8Qquc"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 153,
        "cache_read_input_tokens": 94440,
        "cache_creation_input_tokens": 901,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 50173,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 33,
        "assistant_response_tokens": 153,
        "max_output_tokens": 32768,
        "credits_consumed": 55
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:43:57.751Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01PQaC19knPYocPV4XT8Qquc"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01MhM5UMqXSwXAYd6CrAURsi"
      ],
      "assistant_output": {
        "output_text": "確認是 explicit includes。需要把 `FtdiLock_UT.cs` 加入 `UnitTest.csproj`：\n",
        "thinking": "The project uses explicit file includes. I need to add `FtdiLock_UT.cs` to the `UnitTest.csproj` file. Let me find where to insert it.",
        "assistant_response_tokens": 335
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 335,
        "cache_read_input_tokens": 95341,
        "cache_creation_input_tokens": 236,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 50272,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 64,
        "assistant_response_tokens": 335,
        "max_output_tokens": 32768,
        "credits_consumed": 56
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:44:03.843Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01MhM5UMqXSwXAYd6CrAURsi"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01JZ8WcPyMgNhrK9BDcZ6kj8"
      ],
      "assistant_output": {
        "output_text": "現在再執行 UT，確認 Red（編譯失敗，因為 FtdiLock 還不存在）：\n",
        "thinking": null,
        "assistant_response_tokens": 184
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 184,
        "cache_read_input_tokens": 95577,
        "cache_creation_input_tokens": 431,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 50487,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 106,
        "assistant_response_tokens": 184,
        "max_output_tokens": 32768,
        "credits_consumed": 53
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:44:08.300Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01JZ8WcPyMgNhrK9BDcZ6kj8"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01Hu3PyD3iv94qmT8JxEgcZJ"
      ],
      "assistant_output": {
        "output_text": "Red 確認。`FtdiLock does not exist` 編譯錯誤。\n\n**Step 3：實作 `FtdiLock.cs`**\n",
        "thinking": null,
        "assistant_response_tokens": 937
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 937,
        "cache_read_input_tokens": 96008,
        "cache_creation_input_tokens": 2971,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 50664,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 2277,
        "assistant_response_tokens": 937,
        "max_output_tokens": 32768,
        "credits_consumed": 87
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:44:27.716Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01Hu3PyD3iv94qmT8JxEgcZJ"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01UZUDE8h15PZN9nfvYHYBAi"
      ],
      "assistant_output": {
        "output_text": "需要把 `FtdiLock.cs` 加入 `MPApiLibrary.csproj`：\n",
        "thinking": null,
        "assistant_response_tokens": 192
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 192,
        "cache_read_input_tokens": 98979,
        "cache_creation_input_tokens": 992,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 53989,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 32,
        "assistant_response_tokens": 192,
        "max_output_tokens": 32768,
        "credits_consumed": 59
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:44:32.582Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01UZUDE8h15PZN9nfvYHYBAi"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01Ak8m4vW6Up4MNsS8zAsKwD"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 151,
        "cache_read_input_tokens": 99971,
        "cache_creation_input_tokens": 269,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 54107,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 67,
        "assistant_response_tokens": 151,
        "max_output_tokens": 32768,
        "credits_consumed": 54
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:44:37.759Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01Ak8m4vW6Up4MNsS8zAsKwD"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_018P5BLRpnrnmdNpnscU2GDC"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 182,
        "cache_read_input_tokens": 100240,
        "cache_creation_input_tokens": 214,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 54239,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 50,
        "assistant_response_tokens": 182,
        "max_output_tokens": 32768,
        "credits_consumed": 54
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:44:42.142Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_018P5BLRpnrnmdNpnscU2GDC"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01AkaNZDj3yQci8wxytmCjAo"
      ],
      "assistant_output": {
        "output_text": "**Step 4：執行 UT，確認 Green**\n",
        "thinking": null,
        "assistant_response_tokens": 164
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 164,
        "cache_read_input_tokens": 100454,
        "cache_creation_input_tokens": 280,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 54379,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 107,
        "assistant_response_tokens": 164,
        "max_output_tokens": 32768,
        "credits_consumed": 54
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:44:46.607Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01AkaNZDj3yQci8wxytmCjAo"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01BNMquhBsnYskEu2SscKVfD"
      ],
      "assistant_output": {
        "output_text": "**5 tests passed — Green。** Task 1 完成。\n",
        "thinking": null,
        "assistant_response_tokens": 257
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 257,
        "cache_read_input_tokens": 100734,
        "cache_creation_input_tokens": 8006,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 54552,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 6916,
        "assistant_response_tokens": 257,
        "max_output_tokens": 32768,
        "credits_consumed": 103
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:45:07.253Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01BNMquhBsnYskEu2SscKVfD"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01X6ATSNxxQPkCAdv6fut2hz"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 209,
        "cache_read_input_tokens": 108740,
        "cache_creation_input_tokens": 577,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 61613,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 264,
        "assistant_response_tokens": 209,
        "max_output_tokens": 32768,
        "credits_consumed": 61
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:45:13.732Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01X6ATSNxxQPkCAdv6fut2hz"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_017ffPXDgGvQ4Wkj8JgFd4ng"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 156,
        "cache_read_input_tokens": 109317,
        "cache_creation_input_tokens": 368,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 61978,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 135,
        "assistant_response_tokens": 156,
        "max_output_tokens": 32768,
        "credits_consumed": 59
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:45:17.496Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_017ffPXDgGvQ4Wkj8JgFd4ng"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01BxcHj7ARBWDUtnkyAfxDen"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 124,
        "cache_read_input_tokens": 109685,
        "cache_creation_input_tokens": 334,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 62186,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 134,
        "assistant_response_tokens": 124,
        "max_output_tokens": 32768,
        "credits_consumed": 58
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:45:25.671Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01BxcHj7ARBWDUtnkyAfxDen"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01MmF6kgAin52s3NC7QyHbbs"
      ],
      "assistant_output": {
        "output_text": "---\n\n## Task 2：整合到 `FtdiHelper.get_devices_info()`\n\n**Step 1：修改 `get_devices_info()`**\n",
        "thinking": null,
        "assistant_response_tokens": 1827
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 1827,
        "cache_read_input_tokens": 110019,
        "cache_creation_input_tokens": 295,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 62369,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 105,
        "assistant_response_tokens": 1827,
        "max_output_tokens": 32768,
        "credits_consumed": 99
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:45:59.411Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01MmF6kgAin52s3NC7QyHbbs"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01GZuDw6nJzN2ELPMu4875b6"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 91,
        "cache_read_input_tokens": 110314,
        "cache_creation_input_tokens": 1934,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 64100,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 97,
        "assistant_response_tokens": 91,
        "max_output_tokens": 32768,
        "credits_consumed": 67
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:46:03.091Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01GZuDw6nJzN2ELPMu4875b6"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_012HFmzQ8Xbao5STgD9xM6pJ"
      ],
      "assistant_output": {
        "output_text": "",
        "thinking": "The actual file content is different from what I expected. The file has been updated since the explore agent looked at it. The key differences:\n1. `SetupApiHelper.GetUartSerialMappingSetupApi(_logger)` is now `SetupApiHelper.Resolve().get_uart_serial_mapping(_logger)`\n2. There are additional debug logs for each FTDI index\n3. The structure is different\n\nLet me see the full method to understand the complete structure.",
        "assistant_response_tokens": 213
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 213,
        "cache_read_input_tokens": 112248,
        "cache_creation_input_tokens": 1121,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 64222,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 904,
        "assistant_response_tokens": 213,
        "max_output_tokens": 32768,
        "credits_consumed": 66
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:46:10.735Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_012HFmzQ8Xbao5STgD9xM6pJ"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01JxSCMa6CTGP4kj4E2UryWE"
      ],
      "assistant_output": {
        "output_text": "現在用正確的 line range 替換：\n",
        "thinking": null,
        "assistant_response_tokens": 2000
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 2000,
        "cache_read_input_tokens": 113369,
        "cache_creation_input_tokens": 428,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 65152,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 180,
        "assistant_response_tokens": 2000,
        "max_output_tokens": 32768,
        "credits_consumed": 105
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:46:30.256Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01JxSCMa6CTGP4kj4E2UryWE"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01Fkh6caGcwRbevCbBae48h3"
      ],
      "assistant_output": {
        "output_text": "**Step 2：執行 UT，確認無 regression**\n",
        "thinking": null,
        "assistant_response_tokens": 165
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 165,
        "cache_read_input_tokens": 113797,
        "cache_creation_input_tokens": 2100,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 67109,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 107,
        "assistant_response_tokens": 165,
        "max_output_tokens": 32768,
        "credits_consumed": 72
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:46:35.921Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01Fkh6caGcwRbevCbBae48h3"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01AkzgyGLo2gPTu4XCjdAGKV"
      ],
      "assistant_output": {
        "output_text": "5/5 passed。**Step 3：Commit**\n",
        "thinking": null,
        "assistant_response_tokens": 160
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 160,
        "cache_read_input_tokens": 115897,
        "cache_creation_input_tokens": 7983,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 67284,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 6916,
        "assistant_response_tokens": 160,
        "max_output_tokens": 32768,
        "credits_consumed": 108
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:46:52.981Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01AkzgyGLo2gPTu4XCjdAGKV"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01THC1wJiFM9uHGuwVTfA1D2"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 153,
        "cache_read_input_tokens": 123880,
        "cache_creation_input_tokens": 202,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 74266,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 33,
        "assistant_response_tokens": 153,
        "max_output_tokens": 32768,
        "credits_consumed": 65
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:46:57.280Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01THC1wJiFM9uHGuwVTfA1D2"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_017owipzMYuTCvXKeJQfnhJj"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 123,
        "cache_read_input_tokens": 124082,
        "cache_creation_input_tokens": 257,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 74369,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 82,
        "assistant_response_tokens": 123,
        "max_output_tokens": 32768,
        "credits_consumed": 65
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:47:05.844Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_017owipzMYuTCvXKeJQfnhJj"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_014kLvmdP3ikwoAvECdE7WeA"
      ],
      "assistant_output": {
        "output_text": "---\n\n## Task 3：整合到 `FtdiDeviceChannelHelper.ftd2xx_process()`\n\n**Step 1：修改 `ftd2xx_process()` — 只包 `FT_Open` 那一行**\n",
        "thinking": null,
        "assistant_response_tokens": 679
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 679,
        "cache_read_input_tokens": 124339,
        "cache_creation_input_tokens": 286,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 74500,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 106,
        "assistant_response_tokens": 679,
        "max_output_tokens": 32768,
        "credits_consumed": 78
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:47:18.004Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_014kLvmdP3ikwoAvECdE7WeA"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01T4pndpaDVqZa8ib2Mj9vxt"
      ],
      "assistant_output": {
        "output_text": "**Step 2+3：執行 FtdiDeviceChannelHelper_UT 和 FtdiLock_UT**\n",
        "thinking": null,
        "assistant_response_tokens": 184
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 184,
        "cache_read_input_tokens": 124625,
        "cache_creation_input_tokens": 781,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 75123,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 110,
        "assistant_response_tokens": 184,
        "max_output_tokens": 32768,
        "credits_consumed": 69
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:47:24.024Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01T4pndpaDVqZa8ib2Mj9vxt"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01TiU1nBQhj3bHvWfHGrLoQn"
      ],
      "assistant_output": {
        "output_text": "3/3 passed。**Step 4：Commit**\n",
        "thinking": null,
        "assistant_response_tokens": 162
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 162,
        "cache_read_input_tokens": 125406,
        "cache_creation_input_tokens": 7946,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 75315,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 6877,
        "assistant_response_tokens": 162,
        "max_output_tokens": 32768,
        "credits_consumed": 112
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:47:40.383Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01TiU1nBQhj3bHvWfHGrLoQn"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01MucCWutndeW2i861p5uojX"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 147,
        "cache_read_input_tokens": 133352,
        "cache_creation_input_tokens": 204,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 82260,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 33,
        "assistant_response_tokens": 147,
        "max_output_tokens": 32768,
        "credits_consumed": 69
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:47:44.907Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01MucCWutndeW2i861p5uojX"
      ],
      "tool_use_ask_ids": [
        "toolu_vrtx_01LXMuLb4EjstwG8aMmusooc"
      ],
      "assistant_output": null,
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 120,
        "cache_read_input_tokens": 133556,
        "cache_creation_input_tokens": 243,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 82357,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 76,
        "assistant_response_tokens": 120,
        "max_output_tokens": 32768,
        "credits_consumed": 69
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:47:54.166Z"
    },
    {
      "human_input": null,
      "tool_use_result_ids": [
        "toolu_vrtx_01LXMuLb4EjstwG8aMmusooc"
      ],
      "tool_use_ask_ids": null,
      "assistant_output": {
        "output_text": "全部完成。結果摘要：\n\n---\n\n**✅ 3 commits 完成，8/8 tests passing**\n\n| Commit | 內容 |\n|--------|------|\n| `ded06daf` | 新增 `FtdiLock.cs` + `FtdiLock_UT.cs`（5 tests） |\n| `d5a1aae5` | `FtdiHelper.get_devices_info()` 加鎖 Count+All |\n| `618d5e18` | `ftd2xx_process()` 加鎖 `FT_Open` |\n\n**檔案異動：**\n- `ui/MPApiLibrary/Ftdi/FtdiLock.cs` ← 新增\n- `Test/UnitTest/UT_Implement/MPApiLibrary_csproj/Ftdi/FtdiLock_UT.cs` ← 新增\n- `ui/MPApiLibrary/Ftdi/FtdiHelper.cs` ← 修改\n- `ui/MPApiLibrary/Ftdi/FtdiDeviceChannel.cs` ← 修改\n",
        "thinking": null,
        "assistant_response_tokens": 295
      },
      "token_usage": {
        "input_tokens": 1,
        "output_tokens": 295,
        "cache_read_input_tokens": 133799,
        "cache_creation_input_tokens": 293,
        "system_prompt_tokens": 8771,
        "chat_history_tokens": 82481,
        "current_message_tokens": 0,
        "max_context_tokens": 532768,
        "tool_definitions_tokens": 13831,
        "tool_result_tokens": 111,
        "assistant_response_tokens": 295,
        "max_output_tokens": 32768,
        "credits_consumed": 74
      },
      "model_id": "claude-sonnet-4-6-500k-v1-c4-p2-agent",
      "timestamp": "2026-06-30T03:48:00.809Z"
    }
  ],
  "tool_uses": {
    "toolu_vrtx_01Aq8J2L1GDMPFaRrhmcFmhc": {
      "tool_use_id": "toolu_vrtx_01Aq8J2L1GDMPFaRrhmcFmhc",
      "tool_name": "view",
      "input_json": "{\"path\": \"C:\\\\Users\\\\fwen\\\\.augment\\\\skills\\\\executing-plans\\\\SKILL.md\"}",
      "is_error": false,
      "result_text": "Here's the result of running `cat -n` on C:\\Users\\fwen\\.augment\\skills\\executing-plans\\SKILL.md:\n     1\t---\n     2\tname: executing-plans\n     3\tdescription: Use when you have a written implementation plan to execute in a separate session with review checkpoints\n     4\t---\n     5\t\n     6\t# Executing Plans\n     7\t\n     8\t## Overview\n     9\t\n    10\tLoad plan, review critically, execute all tasks, report when complete.\n    11\t\n    12\t**Announce at start:** \"I'm using the executing-plans skill to implement this plan.\"\n    13\t\n    14\t**Note:** Tell your human partner that Superpowers works much better with access to subagents. The quality of its work will be significantly higher if run on a platform with subagent support (such as Claude Code or Codex). If subagents are available, use superpowers:subagent-driven-development instead of this skill.\n    15\t\n    16\t## The Process\n    17\t\n    18\t### Step 1: Load and Review Plan\n    19\t1. Read plan file\n    20\t2. Review critically - identify any questions or concerns about the plan\n    21\t3. If concerns: Raise them with your human partner before starting\n    22\t4. If no concerns: Create TodoWrite and proceed\n    23\t\n    24\t### Step 2: Execute Tasks\n    25\t\n    26\tFor each task:\n    27\t1. Mark as in_progress\n    28\t2. Follow each step exactly (plan has bite-sized steps)\n    29\t3. Run verifications as specified\n    30\t4. Mark as completed\n    31\t\n    32\t### Step 3: Complete Development\n    33\t\n    34\tAfter all tasks complete and verified:\n    35\t- Announce: \"I'm using the finishing-a-development-branch skill to complete this work.\"\n    36\t- **REQUIRED SUB-SKILL:** Use superpowers:finishing-a-development-branch\n    37\t- Follow that skill to verify tests, present options, execute choice\n    38\t\n    39\t## When to Stop and Ask for Help\n    40\t\n    41\t**STOP executing immediately when:**\n    42\t- Hit a blocker (missing dependency, test fails, instruction unclear)\n    43\t- Plan has critical gaps preventing starting\n    44\t- You don't understand an instruction\n    45\t- Verification fails repeatedly\n    46\t\n    47\t**Ask for clarification rather than guessing.**\n    48\t\n    49\t## When to Revisit Earlier Steps\n    50\t\n    51\t**Return to Review (Step 1) when:**\n    52\t- Partner updates the plan based on your feedback\n    53\t- Fundamental approach needs rethinking\n    54\t\n    55\t**Don't force through blockers** - stop and ask.\n    56\t\n    57\t## Remember\n    58\t- Review plan critically first\n    59\t- Follow plan steps exactly\n    60\t- Don't skip verifications\n    61\t- Reference skills when plan says to\n    62\t- Stop when blocked, don't guess\n    63\t- Never start implementation on main/master branch without explicit user consent\n    64\t\n    65\t## Integration\n    66\t\n    67\t**Required workflow skills:**\n    68\t- **superpowers:using-git-worktrees** - Ensures isolated workspace (creates one or verifies existing)\n    69\t- **superpowers:writing-plans** - Creates the plan this skill executes\n    70\t- **superpowers:finishing-a-development-branch** - Complete development after all tasks\n    71\t\nTotal lines in file: 71\n",
      "start_timestamp": 1782790952431,
      "complete_timestamp": 1782790952722
    },
    "toolu_vrtx_01QbYQZVRD3StwJFiy7wYXHD": {
      "tool_use_id": "toolu_vrtx_01QbYQZVRD3StwJFiy7wYXHD",
      "tool_name": "view",
      "input_json": "{\"path\": \"docs/superpowers/plans/2026-06-30-ftdi-lock.md\"}",
      "is_error": false,
      "result_text": "Here's the result of running `cat -n` on docs/superpowers/plans/2026-06-30-ftdi-lock.md:\n     1\t# FtdiLock 實作計畫\n     2\t\n     3\t> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.\n     4\t\n     5\t**Goal:** 新增跨 process + 跨 thread 的 FTDI 全域鎖，防止 `FT_ListDevices_All` 與 `FT_Open` 同時被多個呼叫者執行導致 channel 被略過的問題。\n     6\t\n     7\t**Architecture:** 新增靜態類別 `FtdiLock`（Named Mutex `Global\\AtmosicFtdiLock`），對外提供 `acquire()` 返回 `IDisposable` 的 `FtdiLockScope`，呼叫端用 `using` 語法包住 FTDI 操作。`FtdiHelper.get_devices_info()` 包住 Count+All，`FtdiDeviceChannelHelper.ftd2xx_process()` 只包住 `FT_Open` 那一行。\n     8\t\n     9\t**Tech Stack:** .NET Framework 4.7.2、`System.Threading.Mutex`、xUnit、NLog.ILogger\n    10\t\n    11\t---\n    12\t\n    13\t## 檔案清單\n    14\t\n    15\t| 動作 | 路徑 |\n    16\t|------|------|\n    17\t| 新增 | `ui/MPApiLibrary/Ftdi/FtdiLock.cs` |\n    18\t| 新增 | `Test/UnitTest/UT_Implement/MPApiLibrary_csproj/Ftdi/FtdiLock_UT.cs` |\n    19\t| 修改 | `ui/MPApiLibrary/Ftdi/FtdiHelper.cs` |\n    20\t| 修改 | `ui/MPApiLibrary/Ftdi/FtdiDeviceChannel.cs` |\n    21\t\n    22\t---\n    23\t\n    24\t## Task 1：實作 `FtdiLock.cs`（TDD）\n    25\t\n    26\t**Files:**\n    27\t- Create: `ui/MPApiLibrary/Ftdi/FtdiLock.cs`\n    28\t- Create: `Test/UnitTest/UT_Implement/MPApiLibrary_csproj/Ftdi/FtdiLock_UT.cs`\n    29\t\n    30\t- [ ] **Step 1：先寫失敗的 UT**\n    31\t\n    32\t建立 `Test/UnitTest/UT_Implement/MPApiLibrary_csproj/Ftdi/FtdiLock_UT.cs`：\n    33\t\n    34\t```csharp\n    35\t/**\n    36\t * @file FtdiLock_UT.cs\n    37\t * @brief Unit tests for FtdiLock cross-process/cross-thread mutex\n    38\t * Copyright (C) Atmosic 2026\n    39\t */\n    40\tusing System;\n    41\tusing System.Threading;\n    42\tusing Atmosic.Lib;\n    43\tusing FakeItEasy;\n    44\tusing NLog;\n    45\tusing Xunit;\n    46\t\n    47\tnamespace Atmosic.UnitTest {\n    48\t    public class FtdiLock_UT {\n    49\t        [Fact]\n    50\t        public void acquire_and_release_succeeds()\n    51\t        {\n    52\t            // Arrange & Act\n    53\t            var ex = Record.Exception(() => {\n    54\t                using (FtdiLock.acquire()) { }\n    55\t            });\n    56\t\n    57\t            // Assert\n    58\t            Assert.Null(ex);\n    59\t        }\n    60\t\n    61\t        [Fact]\n    62\t        public void acquire_twice_sequentially_succeeds()\n    63\t        {\n    64\t            // Arrange & Act\n    65\t            var ex = Record.Exception(() => {\n    66\t                using (FtdiLock.acquire()) { }\n    67\t                using (FtdiLock.acquire()) { }\n    68\t            });\n    69\t\n    70\t            // Assert\n    71\t            Assert.Null(ex);\n    72\t        }\n    73\t\n    74\t        [Fact]\n    75\t        public void acquire_times_out_throws_TimeoutException()\n    76\t        {\n    77\t            // Arrange\n    78\t            var ready = new ManualResetEventSlim(false);\n    79\t            var release = new ManualResetEventSlim(false);\n    80\t            var thread = new Thread(() => {\n    81\t                using (FtdiLock.acquire()) {\n    82\t                    ready.Set();\n    83\t                    release.Wait();\n    84\t                }\n    85\t            });\n    86\t            thread.Start();\n    87\t            ready.Wait();\n    88\t\n    89\t            // Act & Assert\n    90\t            try {\n    91\t                Assert.Throws<TimeoutException>(\n    92\t                    () => FtdiLock.acquire(timeout_ms: 200));\n    93\t            } finally {\n    94\t                release.Set();\n    95\t                thread.Join();\n    96\t            }\n    97\t        }\n    98\t\n    99\t        [Fact]\n   100\t        public void acquire_with_abandoned_mutex_logs_warn_and_continues()\n   101\t        {\n   102\t            // Arrange — a thread acquires the named mutex and exits without releasing\n   103\t            var thread = new Thread(() => {\n   104\t                var m = new Mutex(false, @\"Global\\AtmosicFtdiLock\");\n   105\t                m.WaitOne();\n   106\t                // exit without ReleaseMutex -> OS marks mutex abandoned\n   107\t            });\n   108\t            thread.Start();\n   109\t            thread.Join();\n   110\t\n   111\t            var fakeLogger = A.Fake<ILogger>();\n   112\t\n   113\t            // Act — should NOT throw; should log Warn\n   114\t            var ex = Record.Exception(() => {\n   115\t                using (FtdiLock.acquire(logger: fakeLogger)) { }\n   116\t            });\n   117\t\n   118\t            // Assert\n   119\t            Assert.Null(ex);\n   120\t            A.CallTo(() => fakeLogger.Warn(A<string>.That.Contains(\"abandoned\")))\n   121\t                .MustHaveHappenedOnceExactly();\n   122\t        }\n   123\t\n   124\t        [Fact]\n   125\t        public void set_get_ftdi_lock_timeout_round_trips()\n   126\t        {\n   127\t            // Arrange\n   128\t            int original = FtdiLock.get_ftdi_lock_timeout();\n   129\t\n   130\t            // Act\n   131\t            FtdiLock.set_ftdi_lock_timeout(5000);\n   132\t\n   133\t            // Assert\n   134\t            Assert.Equal(5000, FtdiLock.get_ftdi_lock_timeout());\n   135\t\n   136\t            // Cleanup\n   137\t            FtdiLock.set_ftdi_lock_timeout(original);\n   138\t        }\n   139\t    }\n   140\t}\n   141\t```\n   142\t\n   143\t- [ ] **Step 2：執行 UT，確認 Red（編譯失敗）**\n   144\t\n   145\t```\n   146\tcmd /c .augment\\cmd_script\\run_ut.bat FtdiLock_UT\n   147\t```\n   148\t\n   149\t預期：編譯錯誤 `FtdiLock does not exist`\n   150\t\n   151\t- [ ] **Step 3：實作 `FtdiLock.cs`**\n   152\t\n   153\t建立 `ui/MPApiLibrary/Ftdi/FtdiLock.cs`：\n   154\t\n   155\t```csharp\n   156\t/**\n   157\t * @file FtdiLock.cs\n   158\t * @brief Cross-process and cross-thread FTDI operation lock.\n   159\t *        Mirrors Python ftdi_lock.py.\n   160\t * Copyright (C) Atmosic 2026\n   161\t */\n   162\tusing System;\n   163\tusing System.Threading;\n   164\tusing NLog;\n   165\t\n   166\tnamespace Atmosic.Lib {\n   167\t    /// <summary>\n   168\t    /// IDisposable scope returned by FtdiLock.acquire().\n   169\t    /// Disposing releases the global FTDI mutex.\n   170\t    /// </summary>\n   171\t    public struct FtdiLockScope : IDisposable {\n   172\t        private readonly Mutex _mutex;\n   173\t\n   174\t        internal FtdiLockScope(Mutex mutex)\n   175\t        {\n   176\t            _mutex = mutex;\n   177\t        }\n   178\t\n   179\t        public void Dispose()\n   180\t        {\n   181\t            _mutex.ReleaseMutex();\n   182\t        }\n   183\t    }\n   184\t\n   185\t    /// <summary>\n   186\t    /// Global cross-process and cross-thread lock for FTDI operations.\n   187\t    /// Mirrors Python ftdi_lock.py / ftdi_critical_section().\n   188\t    /// Usage: using (FtdiLock.acquire()) { /* FTDI call */ }\n   189\t    /// </summary>\n   190\t    public static class FtdiLock {\n   191\t        private static readonly Mutex _mutex =\n   192\t            new Mutex(false, @\"Global\\AtmosicFtdiLock\");\n   193\t        private static int _default_timeout_ms = 10_000;\n   194\t\n   195\t        public static void set_ftdi_lock_timeout(int ms)\n   196\t        {\n   197\t            _default_timeout_ms = ms;\n   198\t        }\n   199\t\n   200\t        public static int get_ftdi_lock_timeout()\n   201\t        {\n   202\t            return _default_timeout_ms;\n   203\t        }\n   204\t\n   205\t        /// <summary>\n   206\t        /// Acquire the global FTDI lock. Dispose the returned scope to release.\n   207\t        /// </summary>\n   208\t        /// <param name=\"logger\">Optional logger for warnings.</param>\n   209\t        /// <param name=\"timeout_ms\">Override default timeout in ms.</param>\n   210\t        /// <exception cref=\"TimeoutException\">\n   211\t        /// Thrown when the lock cannot be acquired within the timeout.\n   212\t        /// </exception>\n   213\t        public static FtdiLockScope acquire(\n   214\t            ILogger logger = null, int? timeout_ms = null)\n   215\t        {\n   216\t            int effective = timeout_ms ?? _default_timeout_ms;\n   217\t            try {\n   218\t                bool acquired = _mutex.WaitOne(effective);\n   219\t                if (!acquired) {\n   220\t                    string msg =\n   221\t                        $\"[FtdiLock] timed out acquiring FTDI lock\" +\n   222\t                        $\" after {effective} ms\";\n   223\t                    logger?.Warn(msg);\n   224\t                    throw new TimeoutException(msg);\n   225\t                }\n   226\t            } catch (AbandonedMutexException) {\n   227\t                logger?.Warn(\n   228\t                    \"[FtdiLock] acquired abandoned FTDI mutex;\" +\n   229\t                    \" previous holder may have crashed\");\n   230\t            }\n   231\t            return new FtdiLockScope(_mutex);\n   232\t        }\n   233\t    }\n   234\t}\n   235\t```\n   236\t\n   237\t- [ ] **Step 4：執行 UT，確認 Green**\n   238\t\n   239\t```\n   240\tcmd /c .augment\\cmd_script\\run_ut.bat FtdiLock_UT\n   241\t```\n   242\t\n   243\t預期：5 tests passed\n   244\t\n   245\t- [ ] **Step 5：Commit**\n   246\t\n   247\t```\n   248\tgit add ui/MPApiLibrary/Ftdi/FtdiLock.cs\n   249\tgit add Test/UnitTest/UT_Implement/MPApiLibrary_csproj/Ftdi/FtdiLock_UT.cs\n   250\tgit commit -m \"feat: add FtdiLock cross-process FTDI mutex (mirrors Python ftdi_lock.py)\"\n   251\t```\n   252\t\n   253\t---\n   254\t\n   255\t## Task 2：整合到 `FtdiHelper.get_devices_info()`\n   256\t\n   257\t**Files:**\n   258\t- Modify: `ui/MPApiLibrary/Ftdi/FtdiHelper.cs`\n   259\t\n   260\t- [ ] **Step 1：修改 `get_devices_info()`**\n   261\t\n   262\t將 `get_devices_info()` 整個方法主體改為下列結構\n   263\t（`FT_ListDevices_Count` + buffer 分配 + `FT_ListDevices_All` 包在 `using` 內，\n   264\tpost-processing 在 lock 外；外層 `try/finally` 保證 `FreeHGlobal`）：\n   265\t\n   266\t```csharp\n   267\tpublic Dictionary<string, FtdiDevice> get_devices_info()\n   268\t{\n   269\t    var ftdi_devices = new Dictionary<string, FtdiDevice>();\n   270\t    uint numDevs = 0;\n   271\t    int devcount = 0;\n   272\t    IntPtr[] ba = null;\n   273\t    var allocated = new System.Collections.Generic.List<IntPtr>();\n   274\t\n   275\t    try {\n   276\t        using (FtdiLock.acquire(_logger)) {\n   277\t            FT_STATUS status = FT2xx.FT_ListDevices_Count(\n   278\t                ref numDevs, IntPtr.Zero, FT2xx.FT_LIST_NUMBER_ONLY);\n   279\t            if (status != FT_STATUS.FT_OK) {\n   280\t                throw new Exception(\n   281\t                    $\"FT_ListDevices_Count failed: {status}\");\n   282\t            }\n   283\t            _logger?.Debug(\n   284\t                $\"[FtdiHelper] get_devices_info: found {numDevs}\" +\n   285\t                \" FTDI device(s)\");\n   286\t            if (numDevs == 0) {\n   287\t                return ftdi_devices;\n   288\t            }\n   289\t            devcount = (int)numDevs;\n   290\t            ba = new IntPtr[devcount + 1];\n   291\t            for (int i = 0; i < devcount; i++) {\n   292\t                IntPtr buf = Marshal.AllocHGlobal(64);\n   293\t                ba[i] = buf;\n   294\t                allocated.Add(buf);\n   295\t            }\n   296\t            ba[devcount] = IntPtr.Zero;\n   297\t            status = FT2xx.FT_ListDevices_All(\n   298\t                ba, ref numDevs,\n   299\t                FT2xx.FT_LIST_ALL | FT2xx.FT_OPEN_BY_SERIAL_NUMBER);\n   300\t            if (status != FT_STATUS.FT_OK) {\n   301\t                throw new Exception(\n   302\t                    $\"FT_ListDevices_All failed: {status}\");\n   303\t            }\n   304\t        } // lock released here\n   305\t\n   306\t        var uartPortMapping =\n   307\t            SetupApiHelper.GetUartSerialMappingSetupApi(_logger);\n   308\t\n   309\t        for (int i = 0; i < devcount; i++) {\n   310\t            string serialStr = Marshal.PtrToStringAnsi(ba[i]);\n   311\t            if (string.IsNullOrEmpty(serialStr)) {\n   312\t                continue;\n   313\t            }\n   314\t            string channel = serialStr.Substring(serialStr.Length - 1);\n   315\t            string fullSerial = serialStr.Substring(0,\n   316\t                serialStr.Length - 1);\n   317\t            uartPortMapping.TryGetValue(serialStr, out string comPort);\n   318\t            if (!ftdi_devices.ContainsKey(fullSerial)) {\n   319\t                ftdi_devices[fullSerial] = new FtdiDevice {\n   320\t                    FullSerial = fullSerial };\n   321\t            }\n   322\t            ftdi_devices[fullSerial].Channels[channel] =\n   323\t                new FtdiDeviceChannel {\n   324\t                    Index = i,\n   325\t                    Channel = channel,\n   326\t                    UartSerial = comPort ?? \"Undefined\"\n   327\t                };\n   328\t        }\n   329\t    } finally {\n   330\t        foreach (var buf in allocated) {\n   331\t            Marshal.FreeHGlobal(buf);\n   332\t        }\n   333\t    }\n   334\t    _logger?.Debug(\n   335\t        \"[FtdiHelper] get_devices_info:\" +\n   336\t        $\" {ftdi_devices.Count} unique device(s) enumerated\");\n   337\t    return ftdi_devices;\n   338\t}\n   339\t```\n   340\t\n   341\t- [ ] **Step 2：執行所有 FtdiLock UT，確認無 regression**\n   342\t\n   343\t```\n   344\tcmd /c .augment\\cmd_script\\run_ut.bat FtdiLock_UT\n   345\t```\n   346\t\n   347\t預期：5 tests passed\n   348\t\n   349\t- [ ] **Step 3：Commit**\n   350\t\n   351\t```\n   352\tgit add ui/MPApiLibrary/Ftdi/FtdiHelper.cs\n   353\tgit commit -m \"feat: wrap FT_ListDevices_Count+All in FtdiLock critical section\"\n   354\t```\n   355\t\n   356\t---\n   357\t\n   358\t## Task 3：整合到 `FtdiDeviceChannelHelper.ftd2xx_process()`\n   359\t\n   360\t**Files:**\n   361\t- Modify: `ui/MPApiLibrary/Ftdi/FtdiDeviceChannel.cs`\n   362\t- Test: `Test/UnitTest/UT_Implement/MPApiLibrary_csproj/Ftdi/FtdiDeviceChannelHelper_UT.cs`\n   363\t\n   364\t- [ ] **Step 1：修改 `ftd2xx_process()` — 只包 `FT_Open` 那一行**\n   365\t\n   366\t將 `FtdiDeviceChannelHelper.ftd2xx_process()` 改為：\n   367\t\n   368\t```csharp\n   369\tprivate void ftd2xx_process(Action<IntPtr, byte> action)\n   370\t{\n   371\t    IntPtr handle = IntPtr.Zero;\n   372\t    _logger?.Debug(\n   373\t        \"[FtdiDeviceChannelHelper] open handle,\" +\n   374\t        $\" channel index={_channel.Index}\");\n   375\t    using (FtdiLock.acquire(_logger)) {\n   376\t        _ftd2xx.FT_Open(_channel.Index, ref handle);\n   377\t    }\n   378\t    try {\n   379\t        _ftd2xx.FT_SetBitMode(handle, _output_pin_mask, 1);\n   380\t        byte origin_val = 0;\n   381\t        _ftd2xx.FT_GetBitMode(handle, ref origin_val);\n   382\t        action(handle, origin_val);\n   383\t    } finally {\n   384\t        _ftd2xx.FT_Close(handle);\n   385\t        _logger?.Debug(\n   386\t            \"[FtdiDeviceChannelHelper] close handle,\" +\n   387\t            $\" channel index={_channel.Index}\");\n   388\t    }\n   389\t}\n   390\t```\n   391\t\n   392\t- [ ] **Step 2：執行現有 `FtdiDeviceChannelHelper_UT`，確認無 regression**\n   393\t\n   394\t```\n   395\tcmd /c .augment\\cmd_script\\run_ut.bat FtdiDeviceChannelHelper_UT\n   396\t```\n   397\t\n   398\t預期：3 tests passed（`FT_Open` 是 fake，Mutex acquire/release 正常執行不影響 mock）\n   399\t\n   400\t- [ ] **Step 3：執行全部相關 UT**\n   401\t\n   402\t```\n   403\tcmd /c .augment\\cmd_script\\run_ut.bat FtdiLock_UT\n   404\tcmd /c .augment\\cmd_script\\run_ut.bat FtdiDeviceChannelHelper_UT\n   405\t```\n   406\t\n   407\t預期：8 tests passed (5 + 3)\n   408\t\n   409\t- [ ] **Step 4：Commit**\n   410\t\n   411\t```\n   412\tgit add ui/MPApiLibrary/Ftdi/FtdiDeviceChannel.cs\n   413\tgit commit -m \"feat: wrap FT_Open in FtdiLock critical section\"\n   414\t```\n   415\t\nTotal lines in file: 415\n",
      "start_timestamp": 1782790958541,
      "complete_timestamp": 1782790958626
    },
    "toolu_vrtx_01EgUMgaqnFEHjYY6h8T1hT8": {
      "tool_use_id": "toolu_vrtx_01EgUMgaqnFEHjYY6h8T1hT8",
      "tool_name": "view",
      "input_json": "{\"path\": \".augment/skills/impl_static_function.md\"}",
      "is_error": false,
      "result_text": "Here's the result of running `cat -n` on .augment/skills/impl_static_function.md:\n     1\t---\n     2\tname: impl_static_function\n     3\tdescription: Read when adding a static function call to production code — register a SysFunc delegate so the call can be mocked in unit tests.\n     4\t---\n     5\t\n     6\t# Adding a Static Function to Production Code\n     7\t\n     8\t**When:** production code needs to call a C# static method (e.g., `File.Exists`, `Directory.CreateDirectory`).\n     9\t\n    10\t**Step 1:** Define a delegate in `AtmosicCommonLib/DependencyInjection/SysFunc.cs`:\n    11\t\n    12\t```csharp\n    13\tpublic static class SysFunc {\n    14\t    public delegate bool File__Exists(string path);\n    15\t}\n    16\t```\n    17\t\n    18\t**Step 2:** Register the real implementation in `SysFunc.setup_system_functions()`:\n    19\t\n    20\t```csharp\n    21\tDIMgr.register_static_function<SysFunc.File__Exists>(File.Exists);\n    22\t```\n    23\t\n    24\t**Step 3:** Use via DI in production code:\n    25\t\n    26\t```csharp\n    27\tvar file_exists = DIMgr.get<SysFunc.File__Exists>();\n    28\tif (file_exists(path)) { ... }\n    29\t```\n    30\t\n    31\t**Step 4:** Register a fake in unit tests:\n    32\t\n    33\t```csharp\n    34\tDIMgr.register_static_function<SysFunc.File__Exists>(s => s == \"expected.txt\");\n    35\t```\n    36\t\nTotal lines in file: 36\n",
      "start_timestamp": 1782790958627,
      "complete_timestamp": 1782790958652
    },
    "toolu_vrtx_01NHpepei6wNL5nV2uQ2sKMs": {
      "tool_use_id": "toolu_vrtx_01NHpepei6wNL5nV2uQ2sKMs",
      "tool_name": "view",
      "input_json": "{\"path\": \".augment/skills/impl_class_function.md\"}",
      "is_error": false,
      "result_text": "Here's the result of running `cat -n` on .augment/skills/impl_class_function.md:\n     1\t---\n     2\tname: impl_class_function\n     3\tdescription: Read when adding a new function in a class that calls P/Invoke or other non-mockable dependencies — declare it virtual so it can be overridden in tests.\n     4\t---\n     5\t\n     6\t# Adding a Function in a Class (P/Invoke or non-mockable dependency)\n     7\t\n     8\t**When:** a new function in a class calls P/Invoke or logic that cannot be mocked directly.\n     9\t\n    10\t**Step 1:** Declare the function as `public virtual`:\n    11\t\n    12\t```csharp\n    13\tpublic class MyClass {\n    14\t    public virtual int read_hardware(ushort devid) => SomeNativeApi.Read(devid);\n    15\t\n    16\t    public void run() {\n    17\t        var value = read_hardware(devid);\n    18\t        Console.WriteLine($\"Value: {value}\");\n    19\t    }\n    20\t}\n    21\t```\n    22\t\n    23\t**Step 2:** Override in a test subclass:\n    24\t\n    25\t```csharp\n    26\tpublic class TestableMyClass : MyClass {\n    27\t    public int fake_value { get; set; } = 42;\n    28\t    public override int read_hardware(ushort devid) => fake_value;\n    29\t}\n    30\t```\n    31\t\n    32\tUse `TestableMyClass` in unit tests instead of `MyClass`.\n    33\t\nTotal lines in file: 33\n",
      "start_timestamp": 1782790958653,
      "complete_timestamp": 1782790958679
    },
    "toolu_vrtx_01Dn9W3oDPizf41pjZC5m61n": {
      "tool_use_id": "toolu_vrtx_01Dn9W3oDPizf41pjZC5m61n",
      "tool_name": "add_tasks",
      "input_json": "{\"tasks\": [{\"name\": \"Task 1: \\u5be6\\u4f5c FtdiLock.cs\", \"description\": \"TDD \\u5efa\\u7acb FtdiLock.cs + FtdiLock_UT.cs\", \"parent_task_id\": \"mUFhrN4JjW2UAWMcmhgSWB\", \"state\": \"IN_PROGRESS\"}, {\"name\": \"Task 2: \\u6574\\u5408 FtdiHelper\", \"description\": \"\\u4fee\\u6539 get_devices_info() \\u5305\\u4f4f Count+All\", \"parent_task_id\": \"mUFhrN4JjW2UAWMcmhgSWB\"}, {\"name\": \"Task 3: \\u6574\\u5408 FtdiDeviceChannel\", \"description\": \"\\u4fee\\u6539 ftd2xx_process() \\u5305\\u4f4f FT_Open\", \"parent_task_id\": \"mUFhrN4JjW2UAWMcmhgSWB\"}]}",
      "is_error": false,
      "result_text": "Task list updated successfully. Created: 3, Updated: 1, Deleted: 0.\n\n# Task Changes\n\n## Created Tasks\n\n[/] UUID:mBsmibZDhJ2jbFJ8saN52p NAME:Task 1: 實作 FtdiLock.cs DESCRIPTION:TDD 建立 FtdiLock.cs + FtdiLock_UT.cs\n[ ] UUID:2sL9dmgdCqrnKhQfv9Qwu7 NAME:Task 2: 整合 FtdiHelper DESCRIPTION:修改 get_devices_info() 包住 Count+All\n[ ] UUID:vHKrLaq32pfZ4SwBQedc1e NAME:Task 3: 整合 FtdiDeviceChannel DESCRIPTION:修改 ftd2xx_process() 包住 FT_Open\n\n## Updated Tasks\n\n[ ] UUID:mUFhrN4JjW2UAWMcmhgSWB NAME:Brainstorm FtdiLock C# Design DESCRIPTION:完整走過 brainstorming 流程，為 C# FtdiLock 設計出規格\n",
      "start_timestamp": 1782790974252,
      "complete_timestamp": 1782790974468
    },
    "toolu_vrtx_011iZnHwsAmYuw1bmQPz4M3M": {
      "tool_use_id": "toolu_vrtx_011iZnHwsAmYuw1bmQPz4M3M",
      "tool_name": "save-file",
      "input_json": "{\"instructions_reminder\": \"LIMIT THE FILE CONTENT TO AT MOST 150 LINES. IF MORE CONTENT NEEDS TO BE ADDED USE THE str-replace-editor TOOL TO EDIT THE FILE AFTER IT HAS BEEN CREATED.\", \"path\": \"Test/UnitTest/UT_Implement/MPApiLibrary_csproj/Ftdi/FtdiLock_UT.cs\", \"file_content\": \"/**\\n *******************************************************************************\\n *\\n * @file FtdiLock_UT.cs\\n *\\n * @brief Unit tests for FtdiLock cross-process/cross-thread mutex\\n *\\n * Copyright (C) Atmosic 2026\\n *\\n *******************************************************************************\\n */\\nusing System;\\nusing System.Threading;\\nusing Atmosic.Lib;\\nusing FakeItEasy;\\nusing NLog;\\nusing Xunit;\\n\\nnamespace Atmosic.UnitTest {\\n    public class FtdiLock_UT {\\n        [Fact]\\n        public void acquire_and_release_succeeds()\\n        {\\n            // Arrange & Act\\n            var ex = Record.Exception(() => {\\n                using (FtdiLock.acquire()) { }\\n            });\\n\\n            // Assert\\n            Assert.Null(ex);\\n        }\\n\\n        [Fact]\\n        public void acquire_twice_sequentially_succeeds()\\n        {\\n            // Arrange & Act\\n            var ex = Record.Exception(() => {\\n                using (FtdiLock.acquire()) { }\\n                using (FtdiLock.acquire()) { }\\n            });\\n\\n            // Assert\\n            Assert.Null(ex);\\n        }\\n\\n        [Fact]\\n        public void acquire_times_out_throws_TimeoutException()\\n        {\\n            // Arrange\\n            var ready = new ManualResetEventSlim(false);\\n            var release = new ManualResetEventSlim(false);\\n            var thread = new Thread(() => {\\n                using (FtdiLock.acquire()) {\\n                    ready.Set();\\n                    release.Wait();\\n                }\\n            });\\n            thread.Start();\\n            ready.Wait();\\n\\n            // Act & Assert\\n            try {\\n                Assert.Throws<TimeoutException>(\\n                    () => FtdiLock.acquire(timeout_ms: 200));\\n            } finally {\\n                release.Set();\\n                thread.Join();\\n            }\\n        }\\n\\n        [Fact]\\n        public void acquire_with_abandoned_mutex_logs_warn_and_continues()\\n        {\\n            // Arrange \\u2014 a thread acquires the named mutex and exits without\\n            // releasing; OS marks the mutex abandoned\\n            var thread = new Thread(() => {\\n                var m = new Mutex(false, @\\\"Global\\\\AtmosicFtdiLock\\\");\\n                m.WaitOne();\\n                // intentionally exits without ReleaseMutex\\n            });\\n            thread.Start();\\n            thread.Join();\\n\\n            var fakeLogger = A.Fake<ILogger>();\\n\\n            // Act \\u2014 should NOT throw; should log Warn\\n            var ex = Record.Exception(() => {\\n                using (FtdiLock.acquire(logger: fakeLogger)) { }\\n            });\\n\\n            // Assert\\n            Assert.Null(ex);\\n            A.CallTo(() => fakeLogger.Warn(\\n                A<string>.That.Contains(\\\"abandoned\\\")))\\n                .MustHaveHappenedOnceExactly();\\n        }\\n\\n        [Fact]\\n        public void set_get_ftdi_lock_timeout_round_trips()\\n        {\\n            // Arrange\\n            int original = FtdiLock.get_ftdi_lock_timeout();\\n\\n            // Act\\n            FtdiLock.set_ftdi_lock_timeout(5000);\\n\\n            // Assert\\n            Assert.Equal(5000, FtdiLock.get_ftdi_lock_timeout());\\n\\n            // Cleanup\\n            FtdiLock.set_ftdi_lock_timeout(original);\\n        }\\n    }\\n}\\n\"}",
      "is_error": false,
      "result_text": "File saved.  Saved file {C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPApiLibrary_csproj\\Ftdi\\FtdiLock_UT.cs}",
      "start_timestamp": 1782790992594,
      "complete_timestamp": 1782790992708
    },
    "toolu_vrtx_01KkHEgaWY2S1Ap6juzW7HoP": {
      "tool_use_id": "toolu_vrtx_01KkHEgaWY2S1Ap6juzW7HoP",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c .augment\\\\cmd_script\\\\run_ut.bat FtdiLock_UT\", \"wait\": true, \"max_wait_seconds\": 120, \"cwd\": \"C:\\\\Code\\\\mp\\\\release_luxshare\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\n=== Building Solution ===\r\nMSBuild version 17.12.12+1cce77968 for .NET Framework\r\n\r\n  AtmosicCrypto -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\AES.dll\r\n  AtmosicEnum -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\AtmosicEnum\\bin\\Debug\\AtmosicEnum.dll\r\n  AtmosicCommonLib -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\AtmosicCommonLib.dll\r\n  Atm_Log.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_Log.dll\r\n  Atm_UartCtrl.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_UartCtrl.dll\r\n  Atm_DutCtrl.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_DutCtrl.dll\r\n  Atm_GoldenCtrl.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_GoldenCtrl.dll\r\n  AtmosicXml -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\AtmosicXml.dll\r\n  Atm_HciCmd.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_HciCmd.dll\r\n  Atm_MeasureCtrl.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_MeasureCtrl.dll\r\n  MPApiLibrary -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\MpApilibrary.dll\r\nCSC : warning CS2002: Source file 'C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\CliCmd_Log.cs' specified multiple times [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_g0duhx00_wpftmp.csproj]\r\nCSC : warning CS2002: Source file 'C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskReadLnaTiaCaliResult.cs' specified multiple times [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_g0duhx00_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Properties\\AssemblyInfo.cs(22,32): warning CS7035: The specified version string '*' does not conform to the recommended format - major.minor.build.revision [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_g0duhx00_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\MPSetting\\Storage\\MPStStorage_Programming.cs(37,17): warning CS0628: 'MPStStorage_Programming.SetField<T>(ref T, T, string)': new protected member declared in sealed type [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_g0duhx00_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.atm2_atm3.cs(196,8): warning CS0219: The variable 'ret' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_g0duhx00_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPThread.cs(43,6): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_g0duhx00_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(391,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_g0duhx00_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(397,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_g0duhx00_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(400,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_g0duhx00_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(404,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_g0duhx00_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(414,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_g0duhx00_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(417,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_g0duhx00_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(420,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_g0duhx00_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(423,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_g0duhx00_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(914,21): warning CS1998: This async method lacks 'await' operators and will run synchronously. Consider using the 'await' operator to await non-blocking API calls, or 'await Task.Run(...)' to do CPU-bound work on a background thread. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_g0duhx00_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(559,3): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_g0duhx00_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(563,3): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_g0duhx00_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\CliCmd_APT.cs(86,3): warning CS0162: Unreachable code detected [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_g0duhx00_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\Component\\Form\\FormSecJrnlRuleTable.cs(205,30): warning CS0067: The event 'FormSecJrnlRuleTable.OnClickOk' is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_g0duhx00_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\APT\\CliCmd_APT_DUT_SECJRNL_EraseUnprotected.cs(12,9): warning CS0169: The field 'CliCmd_APT_DUT_SECJRNL_EraseUnprotected.filename' is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_g0duhx00_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\APT\\CliCmd_APT_DUT_RRAM_FW_BOTH.cs(25,10): warning CS0414: The field 'CliCmd_APT_DUT_RRAM_FW_BOTH.bin_type' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_g0duhx00_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(75,21): warning CS0414: The field 'MPItemCollection.RETRY_COUNT' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_g0duhx00_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\MPToolCli.cs(110,16): warning CS0414: The field 'MPToolCli.CMD_SETTING_BAUDRATE' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_g0duhx00_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(2650,15): warning CS0414: The field 'MPItemCollection.RF_TEST_TIMEOUT_S' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_g0duhx00_wpftmp.csproj]\r\nCSC : warning CS2002: Source file 'C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\CliCmd_Log.cs' specified multiple times [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nCSC : warning CS2002: Source file 'C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskReadLnaTiaCaliResult.cs' specified multiple times [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Properties\\AssemblyInfo.cs(22,32): warning CS7035: The specified version string '*' does not conform to the recommended format - major.minor.build.revision [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\MPSetting\\Storage\\MPStStorage_Programming.cs(37,17): warning CS0628: 'MPStStorage_Programming.SetField<T>(ref T, T, string)': new protected member declared in sealed type [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.atm2_atm3.cs(196,8): warning CS0219: The variable 'ret' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPThread.cs(43,6): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(559,3): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(563,3): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(391,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(397,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(400,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(404,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(414,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(417,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(420,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(423,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\CliCmd_APT.cs(86,3): warning CS0162: Unreachable code detected [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(914,21): warning CS1998: This async method lacks 'await' operators and will run synchronously. Consider using the 'await' operator to await non-blocking API calls, or 'await Task.Run(...)' to do CPU-bound work on a background thread. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\Component\\Form\\FormSecJrnlRuleTable.cs(205,30): warning CS0067: The event 'FormSecJrnlRuleTable.OnClickOk' is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\APT\\CliCmd_APT_DUT_SECJRNL_EraseUnprotected.cs(12,9): warning CS0169: The field 'CliCmd_APT_DUT_SECJRNL_EraseUnprotected.filename' is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(2650,15): warning CS0414: The field 'MPItemCollection.RF_TEST_TIMEOUT_S' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(75,21): warning CS0414: The field 'MPItemCollection.RETRY_COUNT' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\APT\\CliCmd_APT_DUT_RRAM_FW_BOTH.cs(25,10): warning CS0414: The field 'CliCmd_APT_DUT_RRAM_FW_BOTH.bin_type' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\MPToolCli.cs(110,16): warning CS0414: The field 'MPToolCli.CMD_SETTING_BAUDRATE' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nALINK : warning AL1053: The version '*' specified for the 'file version' is not in the normal 'major.minor.build.revision' format [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\n  MPTool -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\AtmMPTool.exe\r\n  TestLib -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atmosic.TestLib.dll\r\n  DeviceIntegrationTest -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atmosic.DevIntTest.dll\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(68,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(72,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(41,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(44,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(110,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(132,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\NvdsBuilder_UT.cs(127,13): warning xUnit2029: Do not use Assert.Empty to check if a value does not exist in a collection. Use Assert.DoesNotContain instead. (https://xunit.net/xunit.analyzers/rules/xUnit2029) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\n  UnitTest -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atmosic.UnitTest.dll\r\n=== Running Unit Tests ===\r\nVSTest version 17.12.0 (x64)\r\n\r\nStarting test execution, please wait...\r\nA total of 1 test files matched the specified pattern.\r\n[xUnit.net 00:00:00.00] xUnit.net VSTest Adapter v3.0.2+dd36e86129 (32-bit .NET Framework 4.8.9310.0)\r\n[xUnit.net 00:00:00.79]   Discovering: Atmosic.UnitTest\r\n[xUnit.net 00:00:01.15]   Discovered:  Atmosic.UnitTest\r\nNo test matches the given testcase filter `FullyQualifiedName~FtdiLock_UT` in C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\.augment\\cmd_script\\..\\..\\Release\\Atmosic.UnitTest.dll\r\n\r\n\n</output>",
      "start_timestamp": 1782790998674,
      "complete_timestamp": 1782791015761
    },
    "toolu_vrtx_01BZECweFtkp2rj4zVj5L1nd": {
      "tool_use_id": "toolu_vrtx_01BZECweFtkp2rj4zVj5L1nd",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c findstr /i \\\"FtdiDeviceChannelHelper_UT\\\\|Compile Include\\\\|FtdiLock\\\" Test\\\\UnitTest\\\\UnitTest.csproj\", \"wait\": true, \"max_wait_seconds\": 10, \"cwd\": \"C:\\\\Code\\\\mp\\\\release_luxshare\\\\atmosic\\\\mp\"}",
      "is_error": true,
      "result_text": "Here are the results from executing the command.\n<return-code>\n1\n</return-code>\n<output>\n\n</output>",
      "start_timestamp": 1782791034025,
      "complete_timestamp": 1782791034696
    },
    "toolu_vrtx_01PQaC19knPYocPV4XT8Qquc": {
      "tool_use_id": "toolu_vrtx_01PQaC19knPYocPV4XT8Qquc",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c findstr /i \\\"FtdiDeviceChannelHelper\\\" Test\\\\UnitTest\\\\UnitTest.csproj\", \"wait\": true, \"max_wait_seconds\": 10, \"cwd\": \"C:\\\\Code\\\\mp\\\\release_luxshare\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\n    <Compile Include=\"UT_Implement\\MPApiLibrary_csproj\\Ftdi\\FtdiDeviceChannelHelper_UT.cs\" />\r\n\n</output>",
      "start_timestamp": 1782791037753,
      "complete_timestamp": 1782791038302
    },
    "toolu_vrtx_01MhM5UMqXSwXAYd6CrAURsi": {
      "tool_use_id": "toolu_vrtx_01MhM5UMqXSwXAYd6CrAURsi",
      "tool_name": "str-replace-editor",
      "input_json": "{\"command\": \"str_replace\", \"path\": \"Test/UnitTest/UnitTest.csproj\", \"old_str\": \"    <Compile Include=\\\"UT_Implement\\\\MPApiLibrary_csproj\\\\Ftdi\\\\FtdiDeviceChannelHelper_UT.cs\\\" />\", \"new_str\": \"    <Compile Include=\\\"UT_Implement\\\\MPApiLibrary_csproj\\\\Ftdi\\\\FtdiDeviceChannelHelper_UT.cs\\\" />\\n    <Compile Include=\\\"UT_Implement\\\\MPApiLibrary_csproj\\\\Ftdi\\\\FtdiLock_UT.cs\\\" />\"}",
      "is_error": false,
      "result_text": "Successfully edited the file Test/UnitTest/UnitTest.csproj.\nResult for str_replace for entry with index [0]:\nReplacement successful.\nnew_str starts at line 137 and ends at line 138.\n\nReview the changes and make sure they are as expected (correct indentation, no duplicate lines, etc).\nEdit the file again if necessary.\n",
      "start_timestamp": 1782791043844,
      "complete_timestamp": 1782791043934
    },
    "toolu_vrtx_01JZ8WcPyMgNhrK9BDcZ6kj8": {
      "tool_use_id": "toolu_vrtx_01JZ8WcPyMgNhrK9BDcZ6kj8",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c .augment\\\\cmd_script\\\\run_ut.bat FtdiLock_UT\", \"wait\": true, \"max_wait_seconds\": 120, \"cwd\": \"C:\\\\Code\\\\mp\\\\release_luxshare\\\\atmosic\\\\mp\"}",
      "is_error": true,
      "result_text": "Here are the results from executing the command.\n<return-code>\n1\n</return-code>\n<output>\n=== Building Solution ===\r\nMSBuild version 17.12.12+1cce77968 for .NET Framework\r\n\r\n  AtmosicEnum -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\AtmosicEnum\\bin\\Debug\\AtmosicEnum.dll\r\n  Atm_Log.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_Log.dll\r\n  AtmosicCrypto -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\AES.dll\r\n  AtmosicCommonLib -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\AtmosicCommonLib.dll\r\n  AtmosicXml -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\AtmosicXml.dll\r\n  Atm_UartCtrl.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_UartCtrl.dll\r\n  Atm_GoldenCtrl.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_GoldenCtrl.dll\r\n  Atm_DutCtrl.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_DutCtrl.dll\r\n  Atm_HciCmd.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_HciCmd.dll\r\n  Atm_MeasureCtrl.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_MeasureCtrl.dll\r\n  MPApiLibrary -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\MpApilibrary.dll\r\n  MPTool -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\AtmMPTool.exe\r\n  TestLib -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atmosic.TestLib.dll\r\n  DeviceIntegrationTest -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atmosic.DevIntTest.dll\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPApiLibrary_csproj\\Ftdi\\FtdiLock_UT.cs(26,24): error CS0103: The name 'FtdiLock' does not exist in the current context [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPApiLibrary_csproj\\Ftdi\\FtdiLock_UT.cs(38,24): error CS0103: The name 'FtdiLock' does not exist in the current context [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPApiLibrary_csproj\\Ftdi\\FtdiLock_UT.cs(39,24): error CS0103: The name 'FtdiLock' does not exist in the current context [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPApiLibrary_csproj\\Ftdi\\FtdiLock_UT.cs(53,24): error CS0103: The name 'FtdiLock' does not exist in the current context [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPApiLibrary_csproj\\Ftdi\\FtdiLock_UT.cs(64,27): error CS0103: The name 'FtdiLock' does not exist in the current context [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPApiLibrary_csproj\\Ftdi\\FtdiLock_UT.cs(88,24): error CS0103: The name 'FtdiLock' does not exist in the current context [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPApiLibrary_csproj\\Ftdi\\FtdiLock_UT.cs(102,28): error CS0103: The name 'FtdiLock' does not exist in the current context [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPApiLibrary_csproj\\Ftdi\\FtdiLock_UT.cs(105,13): error CS0103: The name 'FtdiLock' does not exist in the current context [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPApiLibrary_csproj\\Ftdi\\FtdiLock_UT.cs(108,32): error CS0103: The name 'FtdiLock' does not exist in the current context [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPApiLibrary_csproj\\Ftdi\\FtdiLock_UT.cs(111,13): error CS0103: The name 'FtdiLock' does not exist in the current context [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(41,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(44,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(110,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(68,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(72,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(132,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\NvdsBuilder_UT.cs(127,13): warning xUnit2029: Do not use Assert.Empty to check if a value does not exist in a collection. Use Assert.DoesNotContain instead. (https://xunit.net/xunit.analyzers/rules/xUnit2029) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nBUILD FAILED\r\n\n</output>",
      "start_timestamp": 1782791048301,
      "complete_timestamp": 1782791051993
    },
    "toolu_vrtx_01Hu3PyD3iv94qmT8JxEgcZJ": {
      "tool_use_id": "toolu_vrtx_01Hu3PyD3iv94qmT8JxEgcZJ",
      "tool_name": "save-file",
      "input_json": "{\"instructions_reminder\": \"LIMIT THE FILE CONTENT TO AT MOST 150 LINES. IF MORE CONTENT NEEDS TO BE ADDED USE THE str-replace-editor TOOL TO EDIT THE FILE AFTER IT HAS BEEN CREATED.\", \"path\": \"ui/MPApiLibrary/Ftdi/FtdiLock.cs\", \"file_content\": \"/**\\n *******************************************************************************\\n *\\n * @file FtdiLock.cs\\n *\\n * @brief Cross-process and cross-thread FTDI operation lock.\\n *        Mirrors Python ftdi_lock.py.\\n *\\n * Copyright (C) Atmosic 2026\\n *\\n *******************************************************************************\\n */\\nusing System;\\nusing System.Threading;\\nusing NLog;\\n\\nnamespace Atmosic.Lib {\\n    /// <summary>\\n    /// IDisposable scope returned by FtdiLock.acquire().\\n    /// Disposing releases the global FTDI mutex.\\n    /// </summary>\\n    public struct FtdiLockScope : IDisposable {\\n        private readonly Mutex _mutex;\\n\\n        internal FtdiLockScope(Mutex mutex)\\n        {\\n            _mutex = mutex;\\n        }\\n\\n        public void Dispose()\\n        {\\n            _mutex.ReleaseMutex();\\n        }\\n    }\\n\\n    /// <summary>\\n    /// Global cross-process and cross-thread lock for FTDI operations.\\n    /// Mirrors Python ftdi_lock.py / ftdi_critical_section().\\n    /// Usage: using (FtdiLock.acquire()) { /* FTDI call */ }\\n    /// </summary>\\n    public static class FtdiLock {\\n        private static readonly Mutex _mutex =\\n            new Mutex(false, @\\\"Global\\\\AtmosicFtdiLock\\\");\\n        private static int _default_timeout_ms = 10_000;\\n\\n        public static void set_ftdi_lock_timeout(int ms)\\n        {\\n            _default_timeout_ms = ms;\\n        }\\n\\n        public static int get_ftdi_lock_timeout()\\n        {\\n            return _default_timeout_ms;\\n        }\\n\\n        /// <summary>\\n        /// Acquire the global FTDI lock. Dispose the returned scope to release.\\n        /// </summary>\\n        /// <param name=\\\"logger\\\">Optional logger for warnings.</param>\\n        /// <param name=\\\"timeout_ms\\\">Override default timeout in ms.</param>\\n        /// <exception cref=\\\"TimeoutException\\\">\\n        /// Thrown when the lock cannot be acquired within the timeout.\\n        /// </exception>\\n        public static FtdiLockScope acquire(\\n            ILogger logger = null, int? timeout_ms = null)\\n        {\\n            int effective = timeout_ms ?? _default_timeout_ms;\\n            try {\\n                bool acquired = _mutex.WaitOne(effective);\\n                if (!acquired) {\\n                    string msg =\\n                        $\\\"[FtdiLock] timed out acquiring FTDI lock\\\" +\\n                        $\\\" after {effective} ms\\\";\\n                    logger?.Warn(msg);\\n                    throw new TimeoutException(msg);\\n                }\\n            } catch (AbandonedMutexException) {\\n                logger?.Warn(\\n                    \\\"[FtdiLock] acquired abandoned FTDI mutex;\\\" +\\n                    \\\" previous holder may have crashed\\\");\\n            }\\n            return new FtdiLockScope(_mutex);\\n        }\\n    }\\n}\\n\"}",
      "is_error": false,
      "result_text": "File saved.  Saved file {C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPApiLibrary\\Ftdi\\FtdiLock.cs}",
      "start_timestamp": 1782791067717,
      "complete_timestamp": 1782791067795
    },
    "toolu_vrtx_01UZUDE8h15PZN9nfvYHYBAi": {
      "tool_use_id": "toolu_vrtx_01UZUDE8h15PZN9nfvYHYBAi",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c findstr /i \\\"FtdiDeviceChannel.cs\\\\|FtdiHelper.cs\\\" ui\\\\MPApiLibrary\\\\MPApiLibrary.csproj\", \"wait\": true, \"max_wait_seconds\": 10, \"cwd\": \"C:\\\\Code\\\\mp\\\\release_luxshare\\\\atmosic\\\\mp\"}",
      "is_error": true,
      "result_text": "Here are the results from executing the command.\n<return-code>\n1\n</return-code>\n<output>\n'FtdiHelper.cs' is not recognized as an internal or external command,\r\noperable program or batch file.\r\n\n</output>",
      "start_timestamp": 1782791072583,
      "complete_timestamp": 1782791073071
    },
    "toolu_vrtx_01Ak8m4vW6Up4MNsS8zAsKwD": {
      "tool_use_id": "toolu_vrtx_01Ak8m4vW6Up4MNsS8zAsKwD",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c findstr \\\"FtdiDeviceChannel\\\" ui\\\\MPApiLibrary\\\\MPApiLibrary.csproj\", \"wait\": true, \"max_wait_seconds\": 10, \"cwd\": \"C:\\\\Code\\\\mp\\\\release_luxshare\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\n    <Compile Include=\"Ftdi\\FtdiDeviceChannel.cs\" />\r\n\n</output>",
      "start_timestamp": 1782791077759,
      "complete_timestamp": 1782791078257
    },
    "toolu_vrtx_018P5BLRpnrnmdNpnscU2GDC": {
      "tool_use_id": "toolu_vrtx_018P5BLRpnrnmdNpnscU2GDC",
      "tool_name": "str-replace-editor",
      "input_json": "{\"command\": \"str_replace\", \"path\": \"ui/MPApiLibrary/MPApiLibrary.csproj\", \"old_str\": \"    <Compile Include=\\\"Ftdi\\\\FtdiDeviceChannel.cs\\\" />\", \"new_str\": \"    <Compile Include=\\\"Ftdi\\\\FtdiDeviceChannel.cs\\\" />\\n    <Compile Include=\\\"Ftdi\\\\FtdiLock.cs\\\" />\"}",
      "is_error": false,
      "result_text": "Successfully edited the file ui/MPApiLibrary/MPApiLibrary.csproj.\nResult for str_replace for entry with index [0]:\nReplacement successful.\nnew_str starts at line 57 and ends at line 58.\n\nReview the changes and make sure they are as expected (correct indentation, no duplicate lines, etc).\nEdit the file again if necessary.\n",
      "start_timestamp": 1782791082143,
      "complete_timestamp": 1782791082227
    },
    "toolu_vrtx_01AkaNZDj3yQci8wxytmCjAo": {
      "tool_use_id": "toolu_vrtx_01AkaNZDj3yQci8wxytmCjAo",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c .augment\\\\cmd_script\\\\run_ut.bat FtdiLock_UT\", \"wait\": true, \"max_wait_seconds\": 120, \"cwd\": \"C:\\\\Code\\\\mp\\\\release_luxshare\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\n=== Building Solution ===\r\nMSBuild version 17.12.12+1cce77968 for .NET Framework\r\n\r\n  AtmosicCrypto -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\AES.dll\r\n  Atm_Log.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_Log.dll\r\n  AtmosicCommonLib -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\AtmosicCommonLib.dll\r\n  AtmosicEnum -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\AtmosicEnum\\bin\\Debug\\AtmosicEnum.dll\r\n  AtmosicXml -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\AtmosicXml.dll\r\n  Atm_UartCtrl.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_UartCtrl.dll\r\n  Atm_GoldenCtrl.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_GoldenCtrl.dll\r\n  Atm_DutCtrl.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_DutCtrl.dll\r\n  Atm_HciCmd.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_HciCmd.dll\r\n  Atm_MeasureCtrl.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_MeasureCtrl.dll\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPApiLibrary\\CLib.cs(336,26): warning CS0168: The variable 'exp' is declared but never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPApiLibrary\\MPApiLibrary.csproj]\r\n  MPApiLibrary -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\MpApilibrary.dll\r\nCSC : warning CS2002: Source file 'C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\CliCmd_Log.cs' specified multiple times [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_mrn3bue5_wpftmp.csproj]\r\nCSC : warning CS2002: Source file 'C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskReadLnaTiaCaliResult.cs' specified multiple times [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_mrn3bue5_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Properties\\AssemblyInfo.cs(22,32): warning CS7035: The specified version string '*' does not conform to the recommended format - major.minor.build.revision [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_mrn3bue5_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\MPSetting\\Storage\\MPStStorage_Programming.cs(37,17): warning CS0628: 'MPStStorage_Programming.SetField<T>(ref T, T, string)': new protected member declared in sealed type [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_mrn3bue5_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\CliCmd_APT.cs(86,3): warning CS0162: Unreachable code detected [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_mrn3bue5_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPThread.cs(43,6): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_mrn3bue5_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.atm2_atm3.cs(196,8): warning CS0219: The variable 'ret' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_mrn3bue5_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(391,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_mrn3bue5_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(397,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_mrn3bue5_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(400,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_mrn3bue5_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(404,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_mrn3bue5_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(414,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_mrn3bue5_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(417,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_mrn3bue5_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(420,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_mrn3bue5_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(423,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_mrn3bue5_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(914,21): warning CS1998: This async method lacks 'await' operators and will run synchronously. Consider using the 'await' operator to await non-blocking API calls, or 'await Task.Run(...)' to do CPU-bound work on a background thread. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_mrn3bue5_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(559,3): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_mrn3bue5_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(563,3): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_mrn3bue5_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\APT\\CliCmd_APT_DUT_SECJRNL_EraseUnprotected.cs(12,9): warning CS0169: The field 'CliCmd_APT_DUT_SECJRNL_EraseUnprotected.filename' is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_mrn3bue5_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\Component\\Form\\FormSecJrnlRuleTable.cs(205,30): warning CS0067: The event 'FormSecJrnlRuleTable.OnClickOk' is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_mrn3bue5_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(75,21): warning CS0414: The field 'MPItemCollection.RETRY_COUNT' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_mrn3bue5_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\APT\\CliCmd_APT_DUT_RRAM_FW_BOTH.cs(25,10): warning CS0414: The field 'CliCmd_APT_DUT_RRAM_FW_BOTH.bin_type' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_mrn3bue5_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\MPToolCli.cs(110,16): warning CS0414: The field 'MPToolCli.CMD_SETTING_BAUDRATE' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_mrn3bue5_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(2650,15): warning CS0414: The field 'MPItemCollection.RF_TEST_TIMEOUT_S' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_mrn3bue5_wpftmp.csproj]\r\nCSC : warning CS2002: Source file 'C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\CliCmd_Log.cs' specified multiple times [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nCSC : warning CS2002: Source file 'C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskReadLnaTiaCaliResult.cs' specified multiple times [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Properties\\AssemblyInfo.cs(22,32): warning CS7035: The specified version string '*' does not conform to the recommended format - major.minor.build.revision [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\MPSetting\\Storage\\MPStStorage_Programming.cs(37,17): warning CS0628: 'MPStStorage_Programming.SetField<T>(ref T, T, string)': new protected member declared in sealed type [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPThread.cs(43,6): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.atm2_atm3.cs(196,8): warning CS0219: The variable 'ret' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(391,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(397,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(400,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(404,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(414,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(417,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(420,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(423,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\CliCmd_APT.cs(86,3): warning CS0162: Unreachable code detected [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(914,21): warning CS1998: This async method lacks 'await' operators and will run synchronously. Consider using the 'await' operator to await non-blocking API calls, or 'await Task.Run(...)' to do CPU-bound work on a background thread. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(559,3): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(563,3): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\APT\\CliCmd_APT_DUT_SECJRNL_EraseUnprotected.cs(12,9): warning CS0169: The field 'CliCmd_APT_DUT_SECJRNL_EraseUnprotected.filename' is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\Component\\Form\\FormSecJrnlRuleTable.cs(205,30): warning CS0067: The event 'FormSecJrnlRuleTable.OnClickOk' is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\MPToolCli.cs(110,16): warning CS0414: The field 'MPToolCli.CMD_SETTING_BAUDRATE' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\APT\\CliCmd_APT_DUT_RRAM_FW_BOTH.cs(25,10): warning CS0414: The field 'CliCmd_APT_DUT_RRAM_FW_BOTH.bin_type' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(2650,15): warning CS0414: The field 'MPItemCollection.RF_TEST_TIMEOUT_S' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(75,21): warning CS0414: The field 'MPItemCollection.RETRY_COUNT' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nALINK : warning AL1053: The version '*' specified for the 'file version' is not in the normal 'major.minor.build.revision' format [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\n  MPTool -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\AtmMPTool.exe\r\n  TestLib -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atmosic.TestLib.dll\r\n  DeviceIntegrationTest -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atmosic.DevIntTest.dll\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(41,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(44,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(68,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(72,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(110,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(132,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\NvdsBuilder_UT.cs(127,13): warning xUnit2029: Do not use Assert.Empty to check if a value does not exist in a collection. Use Assert.DoesNotContain instead. (https://xunit.net/xunit.analyzers/rules/xUnit2029) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\n  UnitTest -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atmosic.UnitTest.dll\r\n=== Running Unit Tests ===\r\nVSTest version 17.12.0 (x64)\r\n\r\nStarting test execution, please wait...\r\nA total of 1 test files matched the specified pattern.\r\n[xUnit.net 00:00:00.00] xUnit.net VSTest Adapter v3.0.2+dd36e86129 (32-bit .NET Framework 4.8.9310.0)\r\n[xUnit.net 00:00:00.72]   Discovering: Atmosic.UnitTest\r\n[xUnit.net 00:00:01.05]   Discovered:  Atmosic.UnitTest\r\n[xUnit.net 00:00:01.12]   Starting:    Atmosic.UnitTest\r\n[xUnit.net 00:00:02.25]   Finished:    Atmosic.UnitTest\r\n  Passed Atmosic.UnitTest.FtdiLock_UT.acquire_with_abandoned_mutex_logs_warn_and_continues [767 ms]\r\n  Passed Atmosic.UnitTest.FtdiLock_UT.acquire_times_out_throws_TimeoutException [217 ms]\r\n  Passed Atmosic.UnitTest.FtdiLock_UT.set_get_ftdi_lock_timeout_round_trips [36 ms]\r\n  Passed Atmosic.UnitTest.FtdiLock_UT.acquire_twice_sequentially_succeeds [1 ms]\r\n  Passed Atmosic.UnitTest.FtdiLock_UT.acquire_and_release_succeeds [1 ms]\r\n\r\nTest Run Successful.\r\nTotal tests: 5\r\n     Passed: 5\r\n Total time: 4.0777 Seconds\r\n\n</output>",
      "start_timestamp": 1782791086608,
      "complete_timestamp": 1782791099974
    },
    "toolu_vrtx_01BNMquhBsnYskEu2SscKVfD": {
      "tool_use_id": "toolu_vrtx_01BNMquhBsnYskEu2SscKVfD",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c git add ui/MPApiLibrary/Ftdi/FtdiLock.cs Test/UnitTest/UT_Implement/MPApiLibrary_csproj/Ftdi/FtdiLock_UT.cs ui/MPApiLibrary/MPApiLibrary.csproj Test/UnitTest/UnitTest.csproj && git commit -m \\\"feat: add FtdiLock cross-process FTDI mutex (mirrors Python ftdi_lock.py)\\\"\", \"wait\": true, \"max_wait_seconds\": 30, \"cwd\": \"C:\\\\Code\\\\mp\\\\release_luxshare\\\\atmosic\\\\mp\"}",
      "is_error": true,
      "result_text": "Here are the results from executing the command.\n<return-code>\n1\n</return-code>\n<output>\n#< CLIXML\r\n<Objs Version=\"1.1.0.1\" xmlns=\"http://schemas.microsoft.com/powershell/2004/04\"><S S=\"Error\">At line:1 char:182_x000D__x000A_</S><S S=\"Error\">+ ... iLibrary/MPApiLibrary.csproj Test/UnitTest/UnitTest.csproj &amp;&amp; git com ..._x000D__x000A_</S><S S=\"Error\">+                                                                ~~_x000D__x000A_</S><S S=\"Error\">The token '&amp;&amp;' is not a valid statement separator in this version._x000D__x000A_</S><S S=\"Error\">    + CategoryInfo          : ParserError: (:) [], ParentContainsErrorRecordException_x000D__x000A_</S><S S=\"Error\">    + FullyQualifiedErrorId : InvalidEndOfLine_x000D__x000A_</S><S S=\"Error\"> _x000D__x000A_</S></Objs>\n</output>",
      "start_timestamp": 1782791107266,
      "complete_timestamp": 1782791107721
    },
    "toolu_vrtx_01X6ATSNxxQPkCAdv6fut2hz": {
      "tool_use_id": "toolu_vrtx_01X6ATSNxxQPkCAdv6fut2hz",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c git add ui/MPApiLibrary/Ftdi/FtdiLock.cs Test/UnitTest/UT_Implement/MPApiLibrary_csproj/Ftdi/FtdiLock_UT.cs ui/MPApiLibrary/MPApiLibrary.csproj Test/UnitTest/UnitTest.csproj\", \"wait\": true, \"max_wait_seconds\": 15, \"cwd\": \"C:\\\\Code\\\\mp\\\\release_luxshare\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\nwarning: in the working copy of 'atmosic/mp/Test/UnitTest/UT_Implement/MPApiLibrary_csproj/Ftdi/FtdiLock_UT.cs', LF will be replaced by CRLF the next time Git touches it\nwarning: in the working copy of 'atmosic/mp/ui/MPApiLibrary/Ftdi/FtdiLock.cs', LF will be replaced by CRLF the next time Git touches it\n\n</output>",
      "start_timestamp": 1782791113733,
      "complete_timestamp": 1782791114404
    },
    "toolu_vrtx_017ffPXDgGvQ4Wkj8JgFd4ng": {
      "tool_use_id": "toolu_vrtx_017ffPXDgGvQ4Wkj8JgFd4ng",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c git commit -m \\\"feat: add FtdiLock cross-process FTDI mutex (mirrors Python ftdi_lock.py)\\\"\", \"wait\": true, \"max_wait_seconds\": 15, \"cwd\": \"C:\\\\Code\\\\mp\\\\release_luxshare\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\n[add_log_ftdi_setupapi ded06daf] feat: add FtdiLock cross-process FTDI mutex (mirrors Python ftdi_lock.py)\n 4 files changed, 201 insertions(+)\n create mode 100644 atmosic/mp/Test/UnitTest/UT_Implement/MPApiLibrary_csproj/Ftdi/FtdiLock_UT.cs\n create mode 100644 atmosic/mp/ui/MPApiLibrary/Ftdi/FtdiLock.cs\n\n</output>",
      "start_timestamp": 1782791117497,
      "complete_timestamp": 1782791120377
    },
    "toolu_vrtx_01BxcHj7ARBWDUtnkyAfxDen": {
      "tool_use_id": "toolu_vrtx_01BxcHj7ARBWDUtnkyAfxDen",
      "tool_name": "update_tasks",
      "input_json": "{\"tasks\": [{\"task_id\": \"mBsmibZDhJ2jbFJ8saN52p\", \"state\": \"COMPLETE\"}, {\"task_id\": \"2sL9dmgdCqrnKhQfv9Qwu7\", \"state\": \"IN_PROGRESS\"}]}",
      "is_error": false,
      "result_text": "Task list updated successfully. Created: 0, Updated: 2, Deleted: 0.\n\n# Task Changes\n\n## Updated Tasks\n\n[x] UUID:mBsmibZDhJ2jbFJ8saN52p NAME:Task 1: 實作 FtdiLock.cs DESCRIPTION:TDD 建立 FtdiLock.cs + FtdiLock_UT.cs\n[/] UUID:2sL9dmgdCqrnKhQfv9Qwu7 NAME:Task 2: 整合 FtdiHelper DESCRIPTION:修改 get_devices_info() 包住 Count+All\n",
      "start_timestamp": 1782791125672,
      "complete_timestamp": 1782791125765
    },
    "toolu_vrtx_01MmF6kgAin52s3NC7QyHbbs": {
      "tool_use_id": "toolu_vrtx_01MmF6kgAin52s3NC7QyHbbs",
      "tool_name": "str-replace-editor",
      "input_json": "{\"command\": \"str_replace\", \"path\": \"ui/MPApiLibrary/Ftdi/FtdiHelper.cs\", \"old_str\": \"\\tpublic Dictionary<string, FtdiDevice> get_devices_info()\\n\\t{\\n\\t    var ftdi_devices = new Dictionary<string, FtdiDevice>();\\n\\t    uint numDevs = 0;\\n\\n\\t    FT_STATUS status = FT2xx.FT_ListDevices_Count(\\n\\t\\tref numDevs, IntPtr.Zero, FT2xx.FT_LIST_NUMBER_ONLY);\\n\\n\\t    if (status != FT_STATUS.FT_OK) {\\n\\t\\tthrow new Exception($\\\"FT_ListDevices_Count failed: {status}\\\");\\n\\t    }\\n\\t    _logger?.Debug(\\n\\t\\t$\\\"[FtdiHelper] get_devices_info: found {numDevs} FTDI device(s)\\\");\\n\\t    if (numDevs == 0) {\\n\\t\\treturn ftdi_devices;\\n\\t    }\\n\\n\\t    int devcount = (int)numDevs;\\n\\t    IntPtr[] ba = new IntPtr[devcount + 1];\\n\\t    var allocated = new System.Collections.Generic.List<IntPtr>();\\n\\t    try {\\n\\t\\tfor (int i = 0; i < devcount; i++) {\\n\\t\\t    IntPtr buf = Marshal.AllocHGlobal(64);\\n\\t\\t    ba[i] = buf;\\n\\t\\t    allocated.Add(buf);\\n\\t\\t}\\n\\t\\tba[devcount] = IntPtr.Zero;\\n\\n\\t\\tstatus = FT2xx.FT_ListDevices_All(\\n\\t\\t    ba, ref numDevs,\\n\\t\\t    FT2xx.FT_LIST_ALL | FT2xx.FT_OPEN_BY_SERIAL_NUMBER);\\n\\t\\tif (status != FT_STATUS.FT_OK) {\\n\\t\\t    throw new Exception($\\\"FT_ListDevices_All failed: {status}\\\");\\n\\t\\t}\\n\\n\\t\\tvar uartPortMapping =\\n\\t\\t    SetupApiHelper.GetUartSerialMappingSetupApi(_logger);\\n\\n\\t\\tfor (int i = 0; i < devcount; i++) {\\n\\t\\t    string serialStr = Marshal.PtrToStringAnsi(ba[i]);\\n\\t\\t    if (string.IsNullOrEmpty(serialStr)) {\\n\\t\\t\\tcontinue;\\n\\t\\t    }\\n\\n\\t\\t    string channel = serialStr.Substring(serialStr.Length - 1);\\n\\t\\t    string fullSerial = serialStr.Substring(0,\\n\\t\\t\\tserialStr.Length - 1);\\n\\t\\t    uartPortMapping.TryGetValue(serialStr, out string comPort);\\n\\n\\t\\t    if (!ftdi_devices.ContainsKey(fullSerial)) {\\n\\t\\t\\tftdi_devices[fullSerial] = new FtdiDevice {\\n\\t\\t\\t    FullSerial = fullSerial };\\n\\t\\t    }\\n\\n\\t\\t    ftdi_devices[fullSerial].Channels[channel] =\\n\\t\\t    \\tnew FtdiDeviceChannel {\\n\\t\\t\\tIndex = i,\\n\\t\\t\\tChannel = channel,\\n\\t\\t\\tUartSerial = comPort ?? \\\"Undefined\\\"\\n\\t\\t    };\\n\\t\\t}\\n\\t    } finally {\\n\\t\\tforeach (var buf in allocated) {\\n\\t\\t    Marshal.FreeHGlobal(buf);\\n\\t\\t}\\n\\t    }\\n\\t    _logger?.Debug(\\n\\t\\t\\\"[FtdiHelper] get_devices_info:\\\" +\\n\\t\\t$\\\" {ftdi_devices.Count} unique device(s) enumerated\\\");\\n\\t    return ftdi_devices;\\n\\t}\", \"new_str\": \"\\tpublic Dictionary<string, FtdiDevice> get_devices_info()\\n\\t{\\n\\t    var ftdi_devices = new Dictionary<string, FtdiDevice>();\\n\\t    uint numDevs = 0;\\n\\t    int devcount = 0;\\n\\t    IntPtr[] ba = null;\\n\\t    var allocated = new System.Collections.Generic.List<IntPtr>();\\n\\n\\t    try {\\n\\t\\tusing (FtdiLock.acquire(_logger)) {\\n\\t\\t    FT_STATUS status = FT2xx.FT_ListDevices_Count(\\n\\t\\t\\tref numDevs, IntPtr.Zero, FT2xx.FT_LIST_NUMBER_ONLY);\\n\\t\\t    if (status != FT_STATUS.FT_OK) {\\n\\t\\t\\tthrow new Exception(\\n\\t\\t\\t    $\\\"FT_ListDevices_Count failed: {status}\\\");\\n\\t\\t    }\\n\\t\\t    _logger?.Debug(\\n\\t\\t\\t$\\\"[FtdiHelper] get_devices_info: found {numDevs}\\\" +\\n\\t\\t\\t\\\" FTDI device(s)\\\");\\n\\t\\t    if (numDevs == 0) {\\n\\t\\t\\treturn ftdi_devices;\\n\\t\\t    }\\n\\t\\t    devcount = (int)numDevs;\\n\\t\\t    ba = new IntPtr[devcount + 1];\\n\\t\\t    for (int i = 0; i < devcount; i++) {\\n\\t\\t\\tIntPtr buf = Marshal.AllocHGlobal(64);\\n\\t\\t\\tba[i] = buf;\\n\\t\\t\\tallocated.Add(buf);\\n\\t\\t    }\\n\\t\\t    ba[devcount] = IntPtr.Zero;\\n\\t\\t    status = FT2xx.FT_ListDevices_All(\\n\\t\\t\\tba, ref numDevs,\\n\\t\\t\\tFT2xx.FT_LIST_ALL | FT2xx.FT_OPEN_BY_SERIAL_NUMBER);\\n\\t\\t    if (status != FT_STATUS.FT_OK) {\\n\\t\\t\\tthrow new Exception(\\n\\t\\t\\t    $\\\"FT_ListDevices_All failed: {status}\\\");\\n\\t\\t    }\\n\\t\\t} // lock released here\\n\\n\\t\\tvar uartPortMapping =\\n\\t\\t    SetupApiHelper.GetUartSerialMappingSetupApi(_logger);\\n\\n\\t\\tfor (int i = 0; i < devcount; i++) {\\n\\t\\t    string serialStr = Marshal.PtrToStringAnsi(ba[i]);\\n\\t\\t    if (string.IsNullOrEmpty(serialStr)) {\\n\\t\\t\\tcontinue;\\n\\t\\t    }\\n\\t\\t    string channel = serialStr.Substring(serialStr.Length - 1);\\n\\t\\t    string fullSerial = serialStr.Substring(0,\\n\\t\\t\\tserialStr.Length - 1);\\n\\t\\t    uartPortMapping.TryGetValue(serialStr, out string comPort);\\n\\t\\t    if (!ftdi_devices.ContainsKey(fullSerial)) {\\n\\t\\t\\tftdi_devices[fullSerial] = new FtdiDevice {\\n\\t\\t\\t    FullSerial = fullSerial };\\n\\t\\t    }\\n\\t\\t    ftdi_devices[fullSerial].Channels[channel] =\\n\\t\\t\\tnew FtdiDeviceChannel {\\n\\t\\t\\t    Index = i,\\n\\t\\t\\t    Channel = channel,\\n\\t\\t\\t    UartSerial = comPort ?? \\\"Undefined\\\"\\n\\t\\t\\t};\\n\\t\\t}\\n\\t    } finally {\\n\\t\\tforeach (var buf in allocated) {\\n\\t\\t    Marshal.FreeHGlobal(buf);\\n\\t\\t}\\n\\t    }\\n\\t    _logger?.Debug(\\n\\t\\t\\\"[FtdiHelper] get_devices_info:\\\" +\\n\\t\\t$\\\" {ftdi_devices.Count} unique device(s) enumerated\\\");\\n\\t    return ftdi_devices;\\n\\t}\"}",
      "is_error": true,
      "result_text": "Failed to edit the file ui/MPApiLibrary/Ftdi/FtdiHelper.cs. See below for details.\nResult for str_replace for entry with index [0]:\nNo replacement was performed, oldStr did not appear verbatim in ui/MPApiLibrary/Ftdi/FtdiHelper.cs.\n\nFix failed str_replace entries accordingly and try again.\n",
      "start_timestamp": 1782791159412,
      "complete_timestamp": 1782791159422
    },
    "toolu_vrtx_01GZuDw6nJzN2ELPMu4875b6": {
      "tool_use_id": "toolu_vrtx_01GZuDw6nJzN2ELPMu4875b6",
      "tool_name": "view",
      "input_json": "{\"path\": \"ui/MPApiLibrary/Ftdi/FtdiHelper.cs\", \"view_range\": [43, 113]}",
      "is_error": false,
      "result_text": "Here's the result of running `cat -n` on ui/MPApiLibrary/Ftdi/FtdiHelper.cs:\n    43\t\tpublic Dictionary<string, FtdiDevice> get_devices_info()\n    44\t\t{\n    45\t\t    var ftdi_devices = new Dictionary<string, FtdiDevice>();\n    46\t\t    uint numDevs = 0;\n    47\t\n    48\t\t    FT_STATUS status = FT2xx.FT_ListDevices_Count(\n    49\t\t\tref numDevs, IntPtr.Zero, FT2xx.FT_LIST_NUMBER_ONLY);\n    50\t\n    51\t\t    if (status != FT_STATUS.FT_OK) {\n    52\t\t\tthrow new Exception($\"FT_ListDevices_Count failed: {status}\");\n    53\t\t    }\n    54\t\t    _logger?.Debug(\n    55\t\t\t$\"[FtdiHelper] get_devices_info: found {numDevs} FTDI device(s)\");\n    56\t\t    if (numDevs == 0) {\n    57\t\t\treturn ftdi_devices;\n    58\t\t    }\n    59\t\n    60\t\t    int devcount = (int)numDevs;\n    61\t\t    IntPtr[] ba = new IntPtr[devcount + 1];\n    62\t\t    var allocated = new System.Collections.Generic.List<IntPtr>();\n    63\t\t    try {\n    64\t\t\tfor (int i = 0; i < devcount; i++) {\n    65\t\t\t    IntPtr buf = Marshal.AllocHGlobal(64);\n    66\t\t\t    ba[i] = buf;\n    67\t\t\t    allocated.Add(buf);\n    68\t\t\t}\n    69\t\t\tba[devcount] = IntPtr.Zero;\n    70\t\n    71\t\t\tstatus = FT2xx.FT_ListDevices_All(\n    72\t\t\t    ba, ref numDevs,\n    73\t\t\t    FT2xx.FT_LIST_ALL | FT2xx.FT_OPEN_BY_SERIAL_NUMBER);\n    74\t\t\tif (status != FT_STATUS.FT_OK) {\n    75\t\t\t    throw new Exception($\"FT_ListDevices_All failed: {status}\");\n    76\t\t\t}\n    77\t\n    78\t\t\tvar uartPortMapping =\n    79\t\t\t    SetupApiHelper.Resolve().get_uart_serial_mapping(_logger);\n    80\t\n    81\t\t\tfor (int i = 0; i < devcount; i++) {\n    82\t\t\t    string serialStr = Marshal.PtrToStringAnsi(ba[i]);\n    83\t\t\t    if (string.IsNullOrEmpty(serialStr)) {\n    84\t\t\t\t_logger?.Debug(\n    85\t\t\t\t    $\"[FtdiHelper] FTDI index#{i}: Serial number \" +\n    86\t\t\t\t    \"cannot be found, or channel is in use.\");\n    87\t\t\t\tcontinue;\n    88\t\t\t    }\n    89\t\n    90\t\t\t    _logger?.Debug(\n    91\t\t\t\t$\"[FtdiHelper] FTDI index#{i}: {serialStr}\");\n    92\t\n    93\t\t\t    string channel = serialStr.Substring(serialStr.Length - 1);\n    94\t\t\t    string fullSerial = serialStr.Substring(0,\n    95\t\t\t\tserialStr.Length - 1);\n    96\t\t\t    uartPortMapping.TryGetValue(serialStr, out string comPort);\n    97\t\n    98\t\t\t    if (!ftdi_devices.ContainsKey(fullSerial)) {\n    99\t\t\t\tftdi_devices[fullSerial] = new FtdiDevice {\n   100\t\t\t\t    FullSerial = fullSerial };\n   101\t\t\t    }\n   102\t\n   103\t\n   104\t\t\t    ftdi_devices[fullSerial].Channels[channel] =\n   105\t\t\t    \tnew FtdiDeviceChannel {\n   106\t\t\t\tIndex = i,\n   107\t\t\t\tChannel = channel,\n   108\t\t\t\tUartSerial = comPort ?? \"Undefined\"\n   109\t\t\t    };\n   110\t\t\t}\n   111\t\t    } finally {\n   112\t\t\tforeach (var buf in allocated) {\n   113\t\t\t    Marshal.FreeHGlobal(buf);\nTotal lines in file: 201\n",
      "start_timestamp": 1782791163093,
      "complete_timestamp": 1782791163180
    },
    "toolu_vrtx_012HFmzQ8Xbao5STgD9xM6pJ": {
      "tool_use_id": "toolu_vrtx_012HFmzQ8Xbao5STgD9xM6pJ",
      "tool_name": "view",
      "input_json": "{\"path\": \"ui/MPApiLibrary/Ftdi/FtdiHelper.cs\", \"view_range\": [113, 125]}",
      "is_error": false,
      "result_text": "Here's the result of running `cat -n` on ui/MPApiLibrary/Ftdi/FtdiHelper.cs:\n   113\t\t\t    Marshal.FreeHGlobal(buf);\n   114\t\t\t}\n   115\t\t    }\n   116\t\t    _logger?.Debug(\n   117\t\t\t\"[FtdiHelper] get_devices_info:\" +\n   118\t\t\t$\" {ftdi_devices.Count} unique device(s) enumerated\");\n   119\t\t    return ftdi_devices;\n   120\t\t}\n   121\t\n   122\t\t/// <summary>\n   123\t\t/// Find a DLB board by its 5-digit serial number (DevId).\n   124\t\t/// dlb_serial is zero-padded to 5 digits and matched against \"ATMDL*\"\n   125\t\t/// entries.\nTotal lines in file: 201\n",
      "start_timestamp": 1782791170736,
      "complete_timestamp": 1782791170815
    },
    "toolu_vrtx_01JxSCMa6CTGP4kj4E2UryWE": {
      "tool_use_id": "toolu_vrtx_01JxSCMa6CTGP4kj4E2UryWE",
      "tool_name": "str-replace-editor",
      "input_json": "{\"command\": \"str_replace\", \"path\": \"ui/MPApiLibrary/Ftdi/FtdiHelper.cs\", \"old_str_start_line_number_1\": 43, \"old_str_end_line_number_1\": 120, \"old_str_1\": \"\\tpublic Dictionary<string, FtdiDevice> get_devices_info()\\n\\t{\\n\\t    var ftdi_devices = new Dictionary<string, FtdiDevice>();\\n\\t    uint numDevs = 0;\\n\\n\\t    FT_STATUS status = FT2xx.FT_ListDevices_Count(\\n\\t\\tref numDevs, IntPtr.Zero, FT2xx.FT_LIST_NUMBER_ONLY);\\n\\n\\t    if (status != FT_STATUS.FT_OK) {\\n\\t\\tthrow new Exception($\\\"FT_ListDevices_Count failed: {status}\\\");\\n\\t    }\\n\\t    _logger?.Debug(\\n\\t\\t$\\\"[FtdiHelper] get_devices_info: found {numDevs} FTDI device(s)\\\");\\n\\t    if (numDevs == 0) {\\n\\t\\treturn ftdi_devices;\\n\\t    }\\n\\n\\t    int devcount = (int)numDevs;\\n\\t    IntPtr[] ba = new IntPtr[devcount + 1];\\n\\t    var allocated = new System.Collections.Generic.List<IntPtr>();\\n\\t    try {\\n\\t\\tfor (int i = 0; i < devcount; i++) {\\n\\t\\t    IntPtr buf = Marshal.AllocHGlobal(64);\\n\\t\\t    ba[i] = buf;\\n\\t\\t    allocated.Add(buf);\\n\\t\\t}\\n\\t\\tba[devcount] = IntPtr.Zero;\\n\\n\\t\\tstatus = FT2xx.FT_ListDevices_All(\\n\\t\\t    ba, ref numDevs,\\n\\t\\t    FT2xx.FT_LIST_ALL | FT2xx.FT_OPEN_BY_SERIAL_NUMBER);\\n\\t\\tif (status != FT_STATUS.FT_OK) {\\n\\t\\t    throw new Exception($\\\"FT_ListDevices_All failed: {status}\\\");\\n\\t\\t}\\n\\n\\t\\tvar uartPortMapping =\\n\\t\\t    SetupApiHelper.Resolve().get_uart_serial_mapping(_logger);\\n\\n\\t\\tfor (int i = 0; i < devcount; i++) {\\n\\t\\t    string serialStr = Marshal.PtrToStringAnsi(ba[i]);\\n\\t\\t    if (string.IsNullOrEmpty(serialStr)) {\\n\\t\\t\\t_logger?.Debug(\\n\\t\\t\\t    $\\\"[FtdiHelper] FTDI index#{i}: Serial number \\\" +\\n\\t\\t\\t    \\\"cannot be found, or channel is in use.\\\");\\n\\t\\t\\tcontinue;\\n\\t\\t    }\\n\\n\\t\\t    _logger?.Debug(\\n\\t\\t\\t$\\\"[FtdiHelper] FTDI index#{i}: {serialStr}\\\");\\n\\n\\t\\t    string channel = serialStr.Substring(serialStr.Length - 1);\\n\\t\\t    string fullSerial = serialStr.Substring(0,\\n\\t\\t\\tserialStr.Length - 1);\\n\\t\\t    uartPortMapping.TryGetValue(serialStr, out string comPort);\\n\\n\\t\\t    if (!ftdi_devices.ContainsKey(fullSerial)) {\\n\\t\\t\\tftdi_devices[fullSerial] = new FtdiDevice {\\n\\t\\t\\t    FullSerial = fullSerial };\\n\\t\\t    }\\n\\n\\n\\t\\t    ftdi_devices[fullSerial].Channels[channel] =\\n\\t\\t    \\tnew FtdiDeviceChannel {\\n\\t\\t\\tIndex = i,\\n\\t\\t\\tChannel = channel,\\n\\t\\t\\tUartSerial = comPort ?? \\\"Undefined\\\"\\n\\t\\t    };\\n\\t\\t}\\n\\t    } finally {\\n\\t\\tforeach (var buf in allocated) {\\n\\t\\t    Marshal.FreeHGlobal(buf);\\n\\t\\t}\\n\\t    }\\n\\t    _logger?.Debug(\\n\\t\\t\\\"[FtdiHelper] get_devices_info:\\\" +\\n\\t\\t$\\\" {ftdi_devices.Count} unique device(s) enumerated\\\");\\n\\t    return ftdi_devices;\\n\\t}\", \"new_str_1\": \"\\tpublic Dictionary<string, FtdiDevice> get_devices_info()\\n\\t{\\n\\t    var ftdi_devices = new Dictionary<string, FtdiDevice>();\\n\\t    uint numDevs = 0;\\n\\t    int devcount = 0;\\n\\t    IntPtr[] ba = null;\\n\\t    var allocated = new System.Collections.Generic.List<IntPtr>();\\n\\n\\t    try {\\n\\t\\tusing (FtdiLock.acquire(_logger)) {\\n\\t\\t    FT_STATUS status = FT2xx.FT_ListDevices_Count(\\n\\t\\t\\tref numDevs, IntPtr.Zero, FT2xx.FT_LIST_NUMBER_ONLY);\\n\\t\\t    if (status != FT_STATUS.FT_OK) {\\n\\t\\t\\tthrow new Exception(\\n\\t\\t\\t    $\\\"FT_ListDevices_Count failed: {status}\\\");\\n\\t\\t    }\\n\\t\\t    _logger?.Debug(\\n\\t\\t\\t$\\\"[FtdiHelper] get_devices_info: found {numDevs}\\\" +\\n\\t\\t\\t\\\" FTDI device(s)\\\");\\n\\t\\t    if (numDevs == 0) {\\n\\t\\t\\treturn ftdi_devices;\\n\\t\\t    }\\n\\t\\t    devcount = (int)numDevs;\\n\\t\\t    ba = new IntPtr[devcount + 1];\\n\\t\\t    for (int i = 0; i < devcount; i++) {\\n\\t\\t\\tIntPtr buf = Marshal.AllocHGlobal(64);\\n\\t\\t\\tba[i] = buf;\\n\\t\\t\\tallocated.Add(buf);\\n\\t\\t    }\\n\\t\\t    ba[devcount] = IntPtr.Zero;\\n\\t\\t    status = FT2xx.FT_ListDevices_All(\\n\\t\\t\\tba, ref numDevs,\\n\\t\\t\\tFT2xx.FT_LIST_ALL | FT2xx.FT_OPEN_BY_SERIAL_NUMBER);\\n\\t\\t    if (status != FT_STATUS.FT_OK) {\\n\\t\\t\\tthrow new Exception(\\n\\t\\t\\t    $\\\"FT_ListDevices_All failed: {status}\\\");\\n\\t\\t    }\\n\\t\\t} // lock released here\\n\\n\\t\\tvar uartPortMapping =\\n\\t\\t    SetupApiHelper.Resolve().get_uart_serial_mapping(_logger);\\n\\n\\t\\tfor (int i = 0; i < devcount; i++) {\\n\\t\\t    string serialStr = Marshal.PtrToStringAnsi(ba[i]);\\n\\t\\t    if (string.IsNullOrEmpty(serialStr)) {\\n\\t\\t\\t_logger?.Debug(\\n\\t\\t\\t    $\\\"[FtdiHelper] FTDI index#{i}: Serial number \\\" +\\n\\t\\t\\t    \\\"cannot be found, or channel is in use.\\\");\\n\\t\\t\\tcontinue;\\n\\t\\t    }\\n\\t\\t    _logger?.Debug(\\n\\t\\t\\t$\\\"[FtdiHelper] FTDI index#{i}: {serialStr}\\\");\\n\\t\\t    string channel = serialStr.Substring(serialStr.Length - 1);\\n\\t\\t    string fullSerial = serialStr.Substring(0,\\n\\t\\t\\tserialStr.Length - 1);\\n\\t\\t    uartPortMapping.TryGetValue(serialStr, out string comPort);\\n\\t\\t    if (!ftdi_devices.ContainsKey(fullSerial)) {\\n\\t\\t\\tftdi_devices[fullSerial] = new FtdiDevice {\\n\\t\\t\\t    FullSerial = fullSerial };\\n\\t\\t    }\\n\\t\\t    ftdi_devices[fullSerial].Channels[channel] =\\n\\t\\t\\tnew FtdiDeviceChannel {\\n\\t\\t\\t    Index = i,\\n\\t\\t\\t    Channel = channel,\\n\\t\\t\\t    UartSerial = comPort ?? \\\"Undefined\\\"\\n\\t\\t\\t};\\n\\t\\t}\\n\\t    } finally {\\n\\t\\tforeach (var buf in allocated) {\\n\\t\\t    Marshal.FreeHGlobal(buf);\\n\\t\\t}\\n\\t    }\\n\\t    _logger?.Debug(\\n\\t\\t\\\"[FtdiHelper] get_devices_info:\\\" +\\n\\t\\t$\\\" {ftdi_devices.Count} unique device(s) enumerated\\\");\\n\\t    return ftdi_devices;\\n\\t}\"}",
      "is_error": false,
      "result_text": "Successfully edited the file ui/MPApiLibrary/Ftdi/FtdiHelper.cs.\nResult for str_replace for entry with index [1]:\nReplacement successful.\nnew_str starts at line 43 and ends at line 119.\n\nReview the changes and make sure they are as expected (correct indentation, no duplicate lines, etc).\nEdit the file again if necessary.\n",
      "start_timestamp": 1782791190257,
      "complete_timestamp": 1782791190346
    },
    "toolu_vrtx_01Fkh6caGcwRbevCbBae48h3": {
      "tool_use_id": "toolu_vrtx_01Fkh6caGcwRbevCbBae48h3",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c .augment\\\\cmd_script\\\\run_ut.bat FtdiLock_UT\", \"wait\": true, \"max_wait_seconds\": 120, \"cwd\": \"C:\\\\Code\\\\mp\\\\release_luxshare\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\n=== Building Solution ===\r\nMSBuild version 17.12.12+1cce77968 for .NET Framework\r\n\r\n  AtmosicCrypto -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\AES.dll\r\n  Atm_Log.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_Log.dll\r\n  AtmosicEnum -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\AtmosicEnum\\bin\\Debug\\AtmosicEnum.dll\r\n  AtmosicCommonLib -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\AtmosicCommonLib.dll\r\n  AtmosicXml -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\AtmosicXml.dll\r\n  Atm_UartCtrl.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_UartCtrl.dll\r\n  Atm_DutCtrl.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_DutCtrl.dll\r\n  Atm_GoldenCtrl.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_GoldenCtrl.dll\r\n  Atm_HciCmd.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_HciCmd.dll\r\n  Atm_MeasureCtrl.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_MeasureCtrl.dll\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPApiLibrary\\CLib.cs(336,26): warning CS0168: The variable 'exp' is declared but never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPApiLibrary\\MPApiLibrary.csproj]\r\n  MPApiLibrary -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\MpApilibrary.dll\r\nCSC : warning CS2002: Source file 'C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\CliCmd_Log.cs' specified multiple times [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_bneygrdz_wpftmp.csproj]\r\nCSC : warning CS2002: Source file 'C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskReadLnaTiaCaliResult.cs' specified multiple times [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_bneygrdz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Properties\\AssemblyInfo.cs(22,32): warning CS7035: The specified version string '*' does not conform to the recommended format - major.minor.build.revision [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_bneygrdz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\MPSetting\\Storage\\MPStStorage_Programming.cs(37,17): warning CS0628: 'MPStStorage_Programming.SetField<T>(ref T, T, string)': new protected member declared in sealed type [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_bneygrdz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\CliCmd_APT.cs(86,3): warning CS0162: Unreachable code detected [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_bneygrdz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPThread.cs(43,6): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_bneygrdz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.atm2_atm3.cs(196,8): warning CS0219: The variable 'ret' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_bneygrdz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(391,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_bneygrdz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(397,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_bneygrdz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(400,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_bneygrdz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(404,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_bneygrdz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(414,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_bneygrdz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(417,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_bneygrdz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(420,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_bneygrdz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(423,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_bneygrdz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(914,21): warning CS1998: This async method lacks 'await' operators and will run synchronously. Consider using the 'await' operator to await non-blocking API calls, or 'await Task.Run(...)' to do CPU-bound work on a background thread. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_bneygrdz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(559,3): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_bneygrdz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(563,3): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_bneygrdz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\APT\\CliCmd_APT_DUT_SECJRNL_EraseUnprotected.cs(12,9): warning CS0169: The field 'CliCmd_APT_DUT_SECJRNL_EraseUnprotected.filename' is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_bneygrdz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\Component\\Form\\FormSecJrnlRuleTable.cs(205,30): warning CS0067: The event 'FormSecJrnlRuleTable.OnClickOk' is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_bneygrdz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(75,21): warning CS0414: The field 'MPItemCollection.RETRY_COUNT' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_bneygrdz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\MPToolCli.cs(110,16): warning CS0414: The field 'MPToolCli.CMD_SETTING_BAUDRATE' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_bneygrdz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(2650,15): warning CS0414: The field 'MPItemCollection.RF_TEST_TIMEOUT_S' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_bneygrdz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\APT\\CliCmd_APT_DUT_RRAM_FW_BOTH.cs(25,10): warning CS0414: The field 'CliCmd_APT_DUT_RRAM_FW_BOTH.bin_type' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_bneygrdz_wpftmp.csproj]\r\nCSC : warning CS2002: Source file 'C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\CliCmd_Log.cs' specified multiple times [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nCSC : warning CS2002: Source file 'C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskReadLnaTiaCaliResult.cs' specified multiple times [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Properties\\AssemblyInfo.cs(22,32): warning CS7035: The specified version string '*' does not conform to the recommended format - major.minor.build.revision [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\MPSetting\\Storage\\MPStStorage_Programming.cs(37,17): warning CS0628: 'MPStStorage_Programming.SetField<T>(ref T, T, string)': new protected member declared in sealed type [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPThread.cs(43,6): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.atm2_atm3.cs(196,8): warning CS0219: The variable 'ret' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(391,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(397,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(400,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(404,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(414,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(417,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(420,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(423,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\CliCmd_APT.cs(86,3): warning CS0162: Unreachable code detected [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(914,21): warning CS1998: This async method lacks 'await' operators and will run synchronously. Consider using the 'await' operator to await non-blocking API calls, or 'await Task.Run(...)' to do CPU-bound work on a background thread. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(559,3): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(563,3): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\Component\\Form\\FormSecJrnlRuleTable.cs(205,30): warning CS0067: The event 'FormSecJrnlRuleTable.OnClickOk' is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\APT\\CliCmd_APT_DUT_SECJRNL_EraseUnprotected.cs(12,9): warning CS0169: The field 'CliCmd_APT_DUT_SECJRNL_EraseUnprotected.filename' is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\APT\\CliCmd_APT_DUT_RRAM_FW_BOTH.cs(25,10): warning CS0414: The field 'CliCmd_APT_DUT_RRAM_FW_BOTH.bin_type' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(75,21): warning CS0414: The field 'MPItemCollection.RETRY_COUNT' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\MPToolCli.cs(110,16): warning CS0414: The field 'MPToolCli.CMD_SETTING_BAUDRATE' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(2650,15): warning CS0414: The field 'MPItemCollection.RF_TEST_TIMEOUT_S' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nALINK : warning AL1053: The version '*' specified for the 'file version' is not in the normal 'major.minor.build.revision' format [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\n  MPTool -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\AtmMPTool.exe\r\n  TestLib -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atmosic.TestLib.dll\r\n  DeviceIntegrationTest -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atmosic.DevIntTest.dll\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(68,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(72,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(41,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(44,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(110,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(132,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\NvdsBuilder_UT.cs(127,13): warning xUnit2029: Do not use Assert.Empty to check if a value does not exist in a collection. Use Assert.DoesNotContain instead. (https://xunit.net/xunit.analyzers/rules/xUnit2029) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\n  UnitTest -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atmosic.UnitTest.dll\r\n=== Running Unit Tests ===\r\nVSTest version 17.12.0 (x64)\r\n\r\nStarting test execution, please wait...\r\nA total of 1 test files matched the specified pattern.\r\n[xUnit.net 00:00:00.00] xUnit.net VSTest Adapter v3.0.2+dd36e86129 (32-bit .NET Framework 4.8.9310.0)\r\n[xUnit.net 00:00:00.69]   Discovering: Atmosic.UnitTest\r\n[xUnit.net 00:00:01.06]   Discovered:  Atmosic.UnitTest\r\n[xUnit.net 00:00:01.12]   Starting:    Atmosic.UnitTest\r\n[xUnit.net 00:00:02.34]   Finished:    Atmosic.UnitTest\r\n  Passed Atmosic.UnitTest.FtdiLock_UT.acquire_with_abandoned_mutex_logs_warn_and_continues [871 ms]\r\n  Passed Atmosic.UnitTest.FtdiLock_UT.acquire_times_out_throws_TimeoutException [212 ms]\r\n  Passed Atmosic.UnitTest.FtdiLock_UT.set_get_ftdi_lock_timeout_round_trips [35 ms]\r\n  Passed Atmosic.UnitTest.FtdiLock_UT.acquire_twice_sequentially_succeeds [1 ms]\r\n  Passed Atmosic.UnitTest.FtdiLock_UT.acquire_and_release_succeeds [1 ms]\r\n\r\nTest Run Successful.\r\nTotal tests: 5\r\n     Passed: 5\r\n Total time: 4.1289 Seconds\r\n\n</output>",
      "start_timestamp": 1782791195922,
      "complete_timestamp": 1782791208011
    },
    "toolu_vrtx_01AkzgyGLo2gPTu4XCjdAGKV": {
      "tool_use_id": "toolu_vrtx_01AkzgyGLo2gPTu4XCjdAGKV",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c git add ui/MPApiLibrary/Ftdi/FtdiHelper.cs\", \"wait\": true, \"max_wait_seconds\": 10, \"cwd\": \"C:\\\\Code\\\\mp\\\\release_luxshare\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\n\n</output>",
      "start_timestamp": 1782791212982,
      "complete_timestamp": 1782791213605
    },
    "toolu_vrtx_01THC1wJiFM9uHGuwVTfA1D2": {
      "tool_use_id": "toolu_vrtx_01THC1wJiFM9uHGuwVTfA1D2",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c git commit -m \\\"feat: wrap FT_ListDevices_Count+All in FtdiLock critical section\\\"\", \"wait\": true, \"max_wait_seconds\": 15, \"cwd\": \"C:\\\\Code\\\\mp\\\\release_luxshare\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\n[add_log_ftdi_setupapi d5a1aae5] feat: wrap FT_ListDevices_Count+All in FtdiLock critical section\n 1 file changed, 42 insertions(+), 36 deletions(-)\n\n</output>",
      "start_timestamp": 1782791217281,
      "complete_timestamp": 1782791220582
    },
    "toolu_vrtx_017owipzMYuTCvXKeJQfnhJj": {
      "tool_use_id": "toolu_vrtx_017owipzMYuTCvXKeJQfnhJj",
      "tool_name": "update_tasks",
      "input_json": "{\"tasks\": [{\"task_id\": \"2sL9dmgdCqrnKhQfv9Qwu7\", \"state\": \"COMPLETE\"}, {\"task_id\": \"vHKrLaq32pfZ4SwBQedc1e\", \"state\": \"IN_PROGRESS\"}]}",
      "is_error": false,
      "result_text": "Task list updated successfully. Created: 0, Updated: 2, Deleted: 0.\n\n# Task Changes\n\n## Updated Tasks\n\n[x] UUID:2sL9dmgdCqrnKhQfv9Qwu7 NAME:Task 2: 整合 FtdiHelper DESCRIPTION:修改 get_devices_info() 包住 Count+All\n[/] UUID:vHKrLaq32pfZ4SwBQedc1e NAME:Task 3: 整合 FtdiDeviceChannel DESCRIPTION:修改 ftd2xx_process() 包住 FT_Open\n",
      "start_timestamp": 1782791225845,
      "complete_timestamp": 1782791225939
    },
    "toolu_vrtx_014kLvmdP3ikwoAvECdE7WeA": {
      "tool_use_id": "toolu_vrtx_014kLvmdP3ikwoAvECdE7WeA",
      "tool_name": "str-replace-editor",
      "input_json": "{\"command\": \"str_replace\", \"path\": \"ui/MPApiLibrary/Ftdi/FtdiDeviceChannel.cs\", \"old_str\": \"\\tprivate void ftd2xx_process(Action<IntPtr, byte> action)\\n\\t{\\n\\t    IntPtr handle = IntPtr.Zero;\\n\\t    _logger?.Debug(\\n\\t\\t\\\"[FtdiDeviceChannelHelper] open handle,\\\" +\\n\\t\\t$\\\" channel index={_channel.Index}\\\");\\n\\t    _ftd2xx.FT_Open(_channel.Index, ref handle);\\n\\t    try {\\n\\t\\t_ftd2xx.FT_SetBitMode(handle, _output_pin_mask, 1);\\n\\t\\tbyte origin_val = 0;\\n\\t\\t_ftd2xx.FT_GetBitMode(handle, ref origin_val);\\n\\t\\taction(handle, origin_val);\\n\\t    } finally {\\n\\t\\t_ftd2xx.FT_Close(handle);\\n\\t\\t_logger?.Debug(\\n\\t\\t    \\\"[FtdiDeviceChannelHelper] close handle,\\\" +\\n\\t\\t    $\\\" channel index={_channel.Index}\\\");\\n\\t    }\\n\\t}\", \"new_str\": \"\\tprivate void ftd2xx_process(Action<IntPtr, byte> action)\\n\\t{\\n\\t    IntPtr handle = IntPtr.Zero;\\n\\t    _logger?.Debug(\\n\\t\\t\\\"[FtdiDeviceChannelHelper] open handle,\\\" +\\n\\t\\t$\\\" channel index={_channel.Index}\\\");\\n\\t    using (FtdiLock.acquire(_logger)) {\\n\\t\\t_ftd2xx.FT_Open(_channel.Index, ref handle);\\n\\t    }\\n\\t    try {\\n\\t\\t_ftd2xx.FT_SetBitMode(handle, _output_pin_mask, 1);\\n\\t\\tbyte origin_val = 0;\\n\\t\\t_ftd2xx.FT_GetBitMode(handle, ref origin_val);\\n\\t\\taction(handle, origin_val);\\n\\t    } finally {\\n\\t\\t_ftd2xx.FT_Close(handle);\\n\\t\\t_logger?.Debug(\\n\\t\\t    \\\"[FtdiDeviceChannelHelper] close handle,\\\" +\\n\\t\\t    $\\\" channel index={_channel.Index}\\\");\\n\\t    }\\n\\t}\"}",
      "is_error": false,
      "result_text": "Successfully edited the file ui/MPApiLibrary/Ftdi/FtdiDeviceChannel.cs.\nResult for str_replace for entry with index [0]:\nReplacement successful.\nnew_str starts at line 110 and ends at line 130.\n\nReview the changes and make sure they are as expected (correct indentation, no duplicate lines, etc).\nEdit the file again if necessary.\n",
      "start_timestamp": 1782791238005,
      "complete_timestamp": 1782791238100
    },
    "toolu_vrtx_01T4pndpaDVqZa8ib2Mj9vxt": {
      "tool_use_id": "toolu_vrtx_01T4pndpaDVqZa8ib2Mj9vxt",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c .augment\\\\cmd_script\\\\run_ut.bat FtdiDeviceChannelHelper_UT\", \"wait\": true, \"max_wait_seconds\": 120, \"cwd\": \"C:\\\\Code\\\\mp\\\\release_luxshare\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\n=== Building Solution ===\r\nMSBuild version 17.12.12+1cce77968 for .NET Framework\r\n\r\n  AtmosicCrypto -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\AES.dll\r\n  AtmosicEnum -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\AtmosicEnum\\bin\\Debug\\AtmosicEnum.dll\r\n  AtmosicCommonLib -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\AtmosicCommonLib.dll\r\n  Atm_Log.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_Log.dll\r\n  AtmosicXml -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\AtmosicXml.dll\r\n  Atm_UartCtrl.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_UartCtrl.dll\r\n  Atm_DutCtrl.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_DutCtrl.dll\r\n  Atm_GoldenCtrl.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_GoldenCtrl.dll\r\n  Atm_HciCmd.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_HciCmd.dll\r\n  Atm_MeasureCtrl.vcxproj -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atm_MeasureCtrl.dll\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPApiLibrary\\CLib.cs(336,26): warning CS0168: The variable 'exp' is declared but never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPApiLibrary\\MPApiLibrary.csproj]\r\n  MPApiLibrary -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\MpApilibrary.dll\r\nCSC : warning CS2002: Source file 'C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\CliCmd_Log.cs' specified multiple times [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_cwb4iliz_wpftmp.csproj]\r\nCSC : warning CS2002: Source file 'C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskReadLnaTiaCaliResult.cs' specified multiple times [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_cwb4iliz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Properties\\AssemblyInfo.cs(22,32): warning CS7035: The specified version string '*' does not conform to the recommended format - major.minor.build.revision [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_cwb4iliz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\MPSetting\\Storage\\MPStStorage_Programming.cs(37,17): warning CS0628: 'MPStStorage_Programming.SetField<T>(ref T, T, string)': new protected member declared in sealed type [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_cwb4iliz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.atm2_atm3.cs(196,8): warning CS0219: The variable 'ret' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_cwb4iliz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPThread.cs(43,6): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_cwb4iliz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(391,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_cwb4iliz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(397,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_cwb4iliz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(400,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_cwb4iliz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(404,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_cwb4iliz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(414,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_cwb4iliz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(417,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_cwb4iliz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(420,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_cwb4iliz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(423,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_cwb4iliz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(914,21): warning CS1998: This async method lacks 'await' operators and will run synchronously. Consider using the 'await' operator to await non-blocking API calls, or 'await Task.Run(...)' to do CPU-bound work on a background thread. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_cwb4iliz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(559,3): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_cwb4iliz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(563,3): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_cwb4iliz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\CliCmd_APT.cs(86,3): warning CS0162: Unreachable code detected [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_cwb4iliz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\Component\\Form\\FormSecJrnlRuleTable.cs(205,30): warning CS0067: The event 'FormSecJrnlRuleTable.OnClickOk' is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_cwb4iliz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\APT\\CliCmd_APT_DUT_SECJRNL_EraseUnprotected.cs(12,9): warning CS0169: The field 'CliCmd_APT_DUT_SECJRNL_EraseUnprotected.filename' is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_cwb4iliz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(2650,15): warning CS0414: The field 'MPItemCollection.RF_TEST_TIMEOUT_S' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_cwb4iliz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(75,21): warning CS0414: The field 'MPItemCollection.RETRY_COUNT' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_cwb4iliz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\APT\\CliCmd_APT_DUT_RRAM_FW_BOTH.cs(25,10): warning CS0414: The field 'CliCmd_APT_DUT_RRAM_FW_BOTH.bin_type' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_cwb4iliz_wpftmp.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\MPToolCli.cs(110,16): warning CS0414: The field 'MPToolCli.CMD_SETTING_BAUDRATE' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool_cwb4iliz_wpftmp.csproj]\r\nCSC : warning CS2002: Source file 'C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\CliCmd_Log.cs' specified multiple times [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nCSC : warning CS2002: Source file 'C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskReadLnaTiaCaliResult.cs' specified multiple times [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Properties\\AssemblyInfo.cs(22,32): warning CS7035: The specified version string '*' does not conform to the recommended format - major.minor.build.revision [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\MPSetting\\Storage\\MPStStorage_Programming.cs(37,17): warning CS0628: 'MPStStorage_Programming.SetField<T>(ref T, T, string)': new protected member declared in sealed type [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\CliCmd_APT.cs(86,3): warning CS0162: Unreachable code detected [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.atm2_atm3.cs(196,8): warning CS0219: The variable 'ret' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPThread.cs(43,6): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(391,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(397,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(400,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(404,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(414,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(417,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(420,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(423,7): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\MPFactory.cs(914,21): warning CS1998: This async method lacks 'await' operators and will run synchronously. Consider using the 'await' operator to await non-blocking API calls, or 'await Task.Run(...)' to do CPU-bound work on a background thread. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(559,3): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(563,3): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call. [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\Component\\Form\\FormSecJrnlRuleTable.cs(205,30): warning CS0067: The event 'FormSecJrnlRuleTable.OnClickOk' is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\APT\\CliCmd_APT_DUT_SECJRNL_EraseUnprotected.cs(12,9): warning CS0169: The field 'CliCmd_APT_DUT_SECJRNL_EraseUnprotected.filename' is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\MPToolCli.cs(110,16): warning CS0414: The field 'MPToolCli.CMD_SETTING_BAUDRATE' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(2650,15): warning CS0414: The field 'MPItemCollection.RF_TEST_TIMEOUT_S' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\CLI\\APT\\CliCmd_APT_DUT_RRAM_FW_BOTH.cs(25,10): warning CS0414: The field 'CliCmd_APT_DUT_RRAM_FW_BOTH.bin_type' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\Source\\GUI\\GuiTestFlow\\FunctionBase\\MPItemCollection.cs(75,21): warning CS0414: The field 'MPItemCollection.RETRY_COUNT' is assigned but its value is never used [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\nALINK : warning AL1053: The version '*' specified for the 'file version' is not in the normal 'major.minor.build.revision' format [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\ui\\MPTool\\MPTool.csproj]\r\n  MPTool -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\AtmMPTool.exe\r\n  TestLib -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atmosic.TestLib.dll\r\n  DeviceIntegrationTest -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atmosic.DevIntTest.dll\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(41,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(44,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(110,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(68,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(72,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\AtmosicCommonLib_csproj\\DependencyInjection\\DIMgrTests.cs(132,9): warning xUnit1031: Test methods should not use blocking task operations, as they can cause deadlocks. Use an async test method and await instead. (https://xunit.net/xunit.analyzers/rules/xUnit1031) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\nC:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UT_Implement\\MPTool_csproj\\GUI\\GuiTestFlow\\TaskBase\\GuiParallelTestTask\\TaskProgramDevice\\NvdsBuilder_UT.cs(127,13): warning xUnit2029: Do not use Assert.Empty to check if a value does not exist in a collection. Use Assert.DoesNotContain instead. (https://xunit.net/xunit.analyzers/rules/xUnit2029) [C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Test\\UnitTest\\UnitTest.csproj]\r\n  UnitTest -> C:\\Code\\mp\\release_luxshare\\atmosic\\mp\\Release\\Atmosic.UnitTest.dll\r\n=== Running Unit Tests ===\r\nVSTest version 17.12.0 (x64)\r\n\r\nStarting test execution, please wait...\r\nA total of 1 test files matched the specified pattern.\r\n[xUnit.net 00:00:00.00] xUnit.net VSTest Adapter v3.0.2+dd36e86129 (32-bit .NET Framework 4.8.9310.0)\r\n[xUnit.net 00:00:00.70]   Discovering: Atmosic.UnitTest\r\n[xUnit.net 00:00:01.11]   Discovered:  Atmosic.UnitTest\r\n[xUnit.net 00:00:01.19]   Starting:    Atmosic.UnitTest\r\n[xUnit.net 00:00:02.30]   Finished:    Atmosic.UnitTest\r\n  Passed Atmosic.UnitTest.FtdiDeviceChannelHelper_UT.set_output_pin_WithLogger_LogsDebugMessage [968 ms]\r\n  Passed Atmosic.UnitTest.FtdiDeviceChannelHelper_UT.reset_output_pins_WithLogger_LogsDebugMessage [3 ms]\r\n  Passed Atmosic.UnitTest.FtdiDeviceChannelHelper_UT.set_output_pin_WithNullLogger_DoesNotThrow [2 ms]\r\n\r\nTest Run Successful.\r\nTotal tests: 3\r\n     Passed: 3\r\n Total time: 4.0580 Seconds\r\n\n</output>",
      "start_timestamp": 1782791244025,
      "complete_timestamp": 1782791255789
    },
    "toolu_vrtx_01TiU1nBQhj3bHvWfHGrLoQn": {
      "tool_use_id": "toolu_vrtx_01TiU1nBQhj3bHvWfHGrLoQn",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c git add ui/MPApiLibrary/Ftdi/FtdiDeviceChannel.cs\", \"wait\": true, \"max_wait_seconds\": 10, \"cwd\": \"C:\\\\Code\\\\mp\\\\release_luxshare\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\n\n</output>",
      "start_timestamp": 1782791260384,
      "complete_timestamp": 1782791261099
    },
    "toolu_vrtx_01MucCWutndeW2i861p5uojX": {
      "tool_use_id": "toolu_vrtx_01MucCWutndeW2i861p5uojX",
      "tool_name": "launch-process",
      "input_json": "{\"command\": \"cmd /c git commit -m \\\"feat: wrap FT_Open in FtdiLock critical section\\\"\", \"wait\": true, \"max_wait_seconds\": 15, \"cwd\": \"C:\\\\Code\\\\mp\\\\release_luxshare\\\\atmosic\\\\mp\"}",
      "is_error": false,
      "result_text": "Here are the results from executing the command.\n<return-code>\n0\n</return-code>\n<output>\n[add_log_ftdi_setupapi 618d5e18] feat: wrap FT_Open in FtdiLock critical section\n 1 file changed, 3 insertions(+), 1 deletion(-)\n\n</output>",
      "start_timestamp": 1782791264907,
      "complete_timestamp": 1782791267975
    },
    "toolu_vrtx_01LXMuLb4EjstwG8aMmusooc": {
      "tool_use_id": "toolu_vrtx_01LXMuLb4EjstwG8aMmusooc",
      "tool_name": "update_tasks",
      "input_json": "{\"tasks\": [{\"task_id\": \"vHKrLaq32pfZ4SwBQedc1e\", \"state\": \"COMPLETE\"}, {\"task_id\": \"mUFhrN4JjW2UAWMcmhgSWB\", \"state\": \"COMPLETE\"}]}",
      "is_error": false,
      "result_text": "Task list updated successfully. Created: 0, Updated: 2, Deleted: 0.\n\n# Task Changes\n\n## Updated Tasks\n\n[x] UUID:mUFhrN4JjW2UAWMcmhgSWB NAME:Brainstorm FtdiLock C# Design DESCRIPTION:完整走過 brainstorming 流程，為 C# FtdiLock 設計出規格\n[x] UUID:vHKrLaq32pfZ4SwBQedc1e NAME:Task 3: 整合 FtdiDeviceChannel DESCRIPTION:修改 ftd2xx_process() 包住 FT_Open\n",
      "start_timestamp": 1782791274167,
      "complete_timestamp": 1782791274274
    }
  },
  "sub_agent_credits_used": 300.0,
  "sub_agent_cost_usd": null
};