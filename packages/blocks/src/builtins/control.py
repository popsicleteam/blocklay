"""
[control.label]
en = "Control"
zh-hans = "控制"
"""


async def wait(sec: int) -> None:
    """
    keyword = "sleep(%1)"

    [label]
    en = "wait (sec) secs"
    zh-hans = "等待 (sec) 秒"
    """
    pass


# ---


def repeat(num: int) -> None:
    """
    keyword = "for _ in range(%1):_"

    [label]
    en = ["repeat (num)", ">#repeat"]
    zh-hans = ["重复执行 (num) 次", ">#repeat"]
    """
    pass


def forever() -> None:
    """
    keyword = "while 1:"

    [label]
    en = ["forever", ">#repeat"]
    zh-hans = ["重复执行", ">#repeat"]
    """
    pass


# ---


def ifthen(cond: bool) -> None:
    """
    keyword = "if %1:_"

    [label]
    en = "if <cond> then"
    zh-hans = "如果 <> 那么"
    """
    pass


def ifelse(cond: bool) -> None:
    """
    keywords = ["if %1:_", "else:_"]

    [label]
    en = ["if <cond> then", "else"]
    zh-hans = ["如果 <> 那么", "否则"]
    """
    pass


async def wait_until(cond: bool) -> None:
    """
    keyword = "while not %1: await sleep_millisecs(1)"

    [label]
    en = "wait <cond>"
    zh-hans = "等待 <cond>"
    """
    pass


def repeat_until(cond: bool) -> None:
    """
    keyword = "while not %1:_"

    [label]
    en = ["repeat until <cond>", ">#repeat"]
    zh-hans = ["重复执行直到 <cond>", ">#repeat"]
    """
    pass


# ---


def stop() -> None:
    """
    keyword = "return"

    [label]
    en = "stop this script"
    zh-hans = "停止脚本"
    """
    pass


def stop_scripts() -> None:
    """
    keyword = "worker.stop()"

    [label]
    en = "stop other scripts"
    zh-hans = "停止其他脚本"
    """
    pass


# ---


def comment(msg: str) -> None:
    """
    keyword = "# %1"

    [label]
    en = "# (msg)"
    """
    pass


# expands


async def millisecs() -> int:
    """
    keyword = "millisecs()"

    [label]
    en = "running time"
    zh-hans = "运行时间"
    """
    return 0


async def wait_ms(num: int) -> None:
    """
    keyword = "sleep_ms(%1)"

    [label]
    en = "wait (num) millisecs"
    zh-hans = "等待 (num) 毫秒"
    """
    pass


# ---


def forin_repeat(rang: range) -> None:
    """
    keyword = "for $i in %1:_"

    [label]
    en = ""
    zh-hans = ""
    """
    pass


def break_repeat() -> None:
    """
    keyword = "break"

    [label]
    en = "exit repeat"
    zh-hans = "离开重复执行"
    """
    pass


def stopall() -> None:
    """
    keyword = "return stop()"

    [label]
    en = "stop all"
    zh-hans = "全部停止"
    """
    pass
