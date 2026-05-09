"""
[event.label]
en = "Events"
zh-hans = "事件"
"""


def entrypoint() -> None:
    """
    hat = "@worker.entry()"
    keyword = "_"

    [label]
    en = "when started"
    zh-hans = "当启动时"
    """
    pass


def condition(cond: bool) -> None:
    """
    hat = "@worker.entry(%1)"
    keyword = "_"

    [label]
    en = "when <cond>"
    zh-hans = "当 <cond>"
    """
    pass


# ---


def receive(msg: str = "hi") -> None:
    """
    hat = "@worker.receive(%1)"
    keyword = "_"

    [label]
    en = "when receive (msg|menu.broadcast)"
    zh-hans = "当收到 (msg|menu.broadcast)"

    [menus.broadcast]
    dynamic = "broadcast_message"
    """
    pass


def broadcast(msg: str = "hi") -> None:
    """
    keyword = "worker.broadcast(%1)"

    [label]
    en = "broadcast (msg|menu.broadcast)"
    zh-hans = "广播 (msg|menu.broadcast)"

    [menus.broadcast]
    create = "broadcast_message"
    """
    pass
