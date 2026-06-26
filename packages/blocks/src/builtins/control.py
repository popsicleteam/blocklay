"""
[control.label]
en = "Control"
zh-hans = "控制"
"""


async def wait(sec: int) -> None:
    """
    code = "sleep(%1)"

    [label]
    en = "wait (sec) secs"
    zh-hans = "等待 (sec) 秒"
    """
    pass


# ---


def repeat(num: int) -> None:
    """
    code = "for _ in range(%1):_"

    [label]
    en = ["repeat (num)", ">#repeat"]
    zh-hans = ["重复执行 (num) 次", ">#repeat"]
    """
    pass


def forever() -> None:
    """
    code = "while 1:"

    [label]
    en = ["forever", ">#repeat"]
    zh-hans = ["重复执行", ">#repeat"]
    """
    pass


# ---


def ifthen(cond: bool) -> None:
    """
    code = "if %1:_"

    [label]
    en = "if <cond> then"
    zh-hans = "如果 <> 那么"
    """
    pass


def ifelse(cond: bool) -> None:
    """
    codes = ["if %1:_", "else:_"]

    [label]
    en = ["if <cond> then", "else"]
    zh-hans = ["如果 <> 那么", "否则"]
    """
    pass


async def wait_until(cond: bool) -> None:
    """
    code = "while not %1: await sleep_millisecs(1)"

    [label]
    en = "wait <cond>"
    zh-hans = "等待 <cond>"
    """
    pass


def repeat_until(cond: bool) -> None:
    """
    code = "while not %1:_"

    [label]
    en = ["repeat until <cond>", ">#repeat"]
    zh-hans = ["重复执行直到 <cond>", ">#repeat"]
    """
    pass


# ---


def stop() -> None:
    """
    code = "return"

    [label]
    en = "stop this script"
    zh-hans = "停止脚本"
    """
    pass


def stop_scripts() -> None:
    """
    code = "worker.stop()"

    [label]
    en = "stop other scripts"
    zh-hans = "停止其他脚本"
    """
    pass


# ---


def comment(msg: str) -> None:
    """
    code = "# %1"

    [label]
    en = "# (msg)"
    """
    pass


# expands


async def millisecs() -> int:
    """
    code = "millisecs()"

    [label]
    en = "running time"
    zh-hans = "运行时间"
    """
    return 0


async def wait_ms(num: int) -> None:
    """
    code = "sleep_ms(%1)"

    [label]
    en = "wait (num) millisecs"
    zh-hans = "等待 (num) 毫秒"
    """
    pass


# ---


def forin_repeat(rang: range) -> None:
    """
    code = "for $i in %1:_"

    [label]
    en = ""
    zh-hans = ""
    """
    pass


def break_repeat() -> None:
    """
    code = "break"

    [label]
    en = "exit repeat"
    zh-hans = "离开重复执行"
    """
    pass


def stopall() -> None:
    """
    code = "return stop()"

    [label]
    en = "stop all"
    zh-hans = "全部停止"
    """
    pass
