"""
[operator.label]
en = "Operators"
zh-hans = "运算"
"""


def plus(num1: float = 0, num2: float = 0) -> float:
    """
    keyword = "(%1 + %2)"

    [label]
    en = "(num1) + (num2)"
    """
    return 0


def minus(num1: float = 0, num2: float = 0) -> float:
    """
    keyword = "(%1 - %2)"

    [label]
    en = "(num1) - (num2)"
    """
    return 0


def times(num1: float = 0, num2: float = 0) -> float:
    """
    keyword = "(%1 * %2)"

    [label]
    en = "(num1) × (num2)"
    """
    return 0


def divided(num1: float = 0, num2: float = 0) -> float:
    """
    keyword = "(%1 / %2)"

    [label]
    en = "(num1) ÷ (num2)"
    """
    return 0


def mod(num1: float = 0, num2: float = 0) -> float:
    """
    keyword = "(%1 % %2)"

    [label]
    en = "(num1) mod (num2)"
    zh-hans = "(num1) 除以 (num2) 的余数"
    """
    return 0


def power(num1: float = 0, num2: int = 0) -> float:
    """
    keyword = "(%1 ** %2)"

    [label]
    en = "(num1) pow (num2)"
    zh-hans = "(num1) 的 (num2) 次幂"
    """
    return 0


# ---


def equal(num1: str = "0", num2: str = "0") -> bool:
    """
    keyword = "(%1 == %2)"

    [label]
    en = "(num1) = (num2)"
    """
    return False


def unequal(num1: str = "0", num2: str = "0") -> bool:
    """
    keyword = "(%1 != %2)"

    [label]
    en = "(num1) ≠ (num2)"
    """
    return False


def greater(num1: float = 0, num2: float = 0) -> bool:
    """
    keyword = "(%1 > %2)"

    [label]
    en = "(num1) > (num2)"
    """
    return False


def lesser(num1: float = 0, num2: float = 0) -> bool:
    """
    keyword = "(%1 < %2)"

    [label]
    en = "(num1) < (num2)"
    """
    return False


# ---


def and_(cond1: bool, cond2: bool) -> bool:
    """
    keyword = "(%1 and %2)"

    [label]
    en = "<cond1> and <cond2>"
    """
    return False


def or_(cond1: bool, cond2: bool) -> bool:
    """
    keyword = "(%1 or %2)"

    [label]
    en = "<cond1> or <cond2>"
    """
    return False


def not_(cond: bool) -> bool:
    """
    keyword = "(not %1)"

    [label]
    en = "not <cond>"
    """
    return False


# ---


def random(num1: int = 1, num2: int = 10) -> int:
    """
    keyword = "random(%1, %1)"

    [label]
    en = "pick random (num1) to (num2)"
    zh-hans = "在 (num1) 和 (num2) 之间取随机数"
    """
    return 0


def range_(num1: int = 1, num2: int = 10, step: int = 1) -> range:
    """
    keyword = "range(%1, %2, %3)"

    [label]
    en = "range (num1) to (num2) -> by (step)"
    zh-hans = "生成从 (num1) 到 (num2) 的数列 -> 间隔 (step)"
    """
    return range(10)


def round_(num: float = 0) -> float:
    """
    keyword = "round(%1)"

    [label]
    en = "round (num)"
    zh-hans = "四舍五入 (num)"
    """
    return 0


# ---


def min_(num1: float = 0, num2: float = 0, *args) -> float:
    """
    keyword = "min(%1, %2, _)"

    [label]
    en = "min (num1) (num2) -->"
    zh-hans = "取最小 (num1) (num2) -->"
    """
    return 0


def max_(num1: float = 0, num2: float = 0, *args) -> float:
    """
    keyword = "max(%1, %2, _)"

    [label]
    en = "max (num1) (num2) -->"
    zh-hans = "取最大 (num1) (num2) -->"
    """
    return 0


def sum_(num1: float = 0, num2: float = 0, *args) -> float:
    """
    keyword = "sum(%1, %2, _)"

    [label]
    en = "sum (num1) (num2) -->"
    zh-hans = "求和 (num1) (num2) -->"
    """
    return 0


def math_(num: float = 0, opt: str = "abs") -> float:
    """
    keyword = "math.$2(%1)"

    [label]
    en = "[opt|menu.math] of (num)"
    zh-hans = "[opt|menu.math] (num)"

    [menu.math."abs"]
    en = "abs"
    zh-hans = "绝对值"

    [menu.math."floor"]
    en = "floor"
    zh-hans = "向下取整"

    [menu.math."ceil"]
    en = "ceiling"
    zh-hans = "向上取整"

    [menu.math."sqrt"]
    en = "sqrt"
    zh-hans = "平方根"

    [menu.math."radians"]
    en = "radians"
    zh-hans = "弧度"

    [menu.math."degrees"]
    en = "degrees"
    zh-hans = "角度"

    [menu.math."sin"]
    en = "sin"

    [menu.math."cos"]
    en = "cos"

    [menu.math."tan"]
    en = "tan"

    [menu.math."asin"]
    en = "asin"

    [menu.math."acos"]
    en = "acos"

    [menu.math."atan"]
    en = "atan"

    [menu.math."ln"]
    en = "ln"

    [menu.math."log"]
    en = "log"

    [menu.math."log10"]
    en = "log10"
    """
    return 0


# ---


def lenof(obj: str = "") -> float:
    """
    keyword = "len(%1)"

    [label]
    en = "length of (obj)"
    zh-hans = "(obj) 的长度"
    """
    return 0


def convert(num: str = "1", opt: str = "int") -> int:
    """
    keyword = "$2(%1)"

    [label]
    en = "convert (num) to [opt|menu.type]"
    zh-hans = "将 (num) 转为 [opt|menu.type]"

    [menu.type."int"]
    en = "int"

    [menu.type."float"]
    en = "float"

    [menu.type."str"]
    en = "string"

    [menu.type."ord"]
    en = "ascii"

    [menu.type."chr"]
    en = "char"

    [menu.type."hex"]
    en = "hex"

    [menu.type."list"]
    en = "list"

    [menu.type."bytes"]
    en = "bytes"
    """
    return 0


# expands


def constant(opt: str = "pi") -> float:
    """
    keyword = "math.$1"

    [label]
    en = "[opt|menu.const]"

    [menu.const."pi"]
    en = "pi"

    [menu.const."e"]
    en = "e"
    """
    return 0


def greater_equal(num1: float = 0, num2: float = 0) -> bool:
    """
    keyword = "(%1 >= %2)"

    [label]
    en = "(num1) ≥ (num2)"
    """
    return False


def lesser_equal(num1: float = 0, num2: float = 0) -> bool:
    """
    keyword = "(%1 <= %2)"

    [label]
    en = "(num1) ≤ (num2)"
    """
    return False


# ---


def clamp(num: int = 0, min: int = 0, max: int = 255) -> int:
    """
    keyword = "clamp(%1, %2, %3)"

    [label]
    en = "clamp (num) between (min) to (max)"
    zh-hans = "约束 (num) 在 (min) 和 (max) 之间"
    """
    return 0


def wrap_clamp(num: int = 0, min: int = 0, max: int = 255) -> int:
    """
    keyword = "wrap_clamp(%1, %2, %3)"

    [label]
    en = "wrap clamp (num) between (min) to (max)"
    zh-hans = "环形约束 (num) 在 (min) 和 (max) 之间"
    """
    return 0


def mapping(
    num: int = 0, min1: int = 0, max1: int = 255, min2: int = 0, max2: int = 1023
) -> int:
    """
    keyword = "mapping(%1, %2, %3, %4, %5)"

    [label]
    en = "map (num) from (min1) and (max1) to (min2) and (max2)"
    zh-hans = "将 (num) 从 (min1) 和 (max1) 之间映射到 (min2) 和 (max2)"
    """
    return 0


# ---


def bitwise_not(num: int = 0) -> int:
    """
    keyword = "(~%1)"

    [label]
    en = "~ (num1)"
    """
    return 0


def bitwise_and(num1: int = 0, num2: int = 0) -> int:
    """
    keyword = "(%1 & %2)"

    [label]
    en = "(num1) & (num2)"
    """
    return 0


def bitwise_or(num1: int = 0, num2: int = 0) -> int:
    """
    keyword = "(%1 | %2)"

    [label]
    en = "(num1) | (num2)"
    """
    return 0


def bitwise_xor(num1: int = 0, num2: int = 0) -> int:
    """
    keyword = "(%1 ^ %2)"

    [label]
    en = "(num1) ∧ (num2)"
    """
    return 0


def bitwise_left(num1: int = 0, num2: int = 0) -> int:
    """
    keyword = "(%1 << %2)"

    [label]
    en = "(num1) « (num2)"
    """
    return 0


def bitwise_right(num1: int = 0, num2: int = 0) -> int:
    """
    keyword = "(%1 >> %2)"

    [label]
    en = "(num1) » (num2)"
    """
    return 0
