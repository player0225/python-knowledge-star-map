// @ts-nocheck
'use strict';

import {
  EXTRA_CLUSTERS, EXTRA_SOURCES, EXTRA_NODES, EXTRA_EDGES,
  EXTRA_PATHS, EXTRA_VIDEO_GUIDES, EXTRA_VIDEO_NODE
} from './atlas-extra';

/* ============================================================
   1. 数据：知识簇 / 知识点 / 关联 / 学习路线 / 来源
   ============================================================ */
const CLUSTERS = [
  {id:'syntax', name:'语法基础', en:'SYNTAX', color:'#7dd3fc', hint:'名字、类型与流程控制'},
  {id:'data', name:'数据结构', en:'DATA STRUCTURES', color:'#6ee7b7', hint:'组织与访问数据的容器'},
  {id:'func', name:'函数与迭代', en:'FUNCTIONS', color:'#c4b5fd', hint:'把逻辑封装成可复用的单元'},
  {id:'oop', name:'面向对象', en:'OBJECT MODEL', color:'#f0abfc', hint:'用类型描述状态与行为'},
  {id:'error', name:'异常与资源', en:'ERRORS & I/O', color:'#fcd34d', hint:'让失败可控，让资源释放'},
  {id:'stdlib', name:'标准库', en:'STDLIB', color:'#93c5fd', hint:'电池内置的日常工具箱'},
  {id:'internals', name:'进阶机制', en:'INTERNALS', color:'#f9a8d4', hint:'解释器与对象模型的深处'},
  {id:'concurrency', name:'并发与性能', en:'CONCURRENCY', color:'#fdba74', hint:'同时做事，并把事做快'},
  {id:'engineering', name:'工程实践', en:'ENGINEERING', color:'#86efac', hint:'从脚本走向可交付的项目'},
  ...EXTRA_CLUSTERS,
  {id:'libs', name:'Python 库星系', en:'LIBRARY GALAXY', color:'#fb7185', hint:'第三方生态：数据、Web、工程与可视化', satellite:true}
];

const SOURCES = {
  doc: {name:'Python 3.15 官方文档', note:'docs.python.org · 语言参考与标准库', url:'https://docs.python.org/3.15/'},
  pep8: {name:'PEP 8 · Style Guide', note:'peps.python.org · 代码风格指南', url:'https://peps.python.org/pep-0008/'},
  pep484: {name:'PEP 484 · Type Hints', note:'peps.python.org · 类型注解规范', url:'https://peps.python.org/pep-0484/'},
  flb: {name:'Fluent Python, 2nd ed.', note:'Luciano Ramalho · O\u2019Reilly', url:'https://www.oreilly.com/library/view/fluent-python-2nd/9781492056348/'},
  cookbook: {name:'Python Cookbook, 3rd ed.', note:'David Beazley · O\u2019Reilly', url:'https://www.oreilly.com/library/view/python-cookbook-3rd/9781449340377/'},
  cpython: {name:'CPython Internals', note:'Anthony Shaw · 解释器实现', url:'https://realpython.com/products/cpython-internals-book/'},
  pypi: {name:'PyPI · Python Package Index', note:'pypi.org · 第三方库索引', url:'https://pypi.org/'},
  ...EXTRA_SOURCES
};

/* 视频导览：B 站精选，按知识簇给默认片单，个别节点用更贴题的片子覆盖。 */
const VIDEO_META = {
  BV1axfSYLEVk:['变量与数据类型','25:41'],
  BV1KN4y1D7Aw:['字符串常用操作','29:59'],
  BV1Qu41117WB:['for / while 循环','11:41'],
  BV1TE411o729:['列表、元组和字典','41:08'],
  BV1Av7DzVEse:['字典：12 分钟入门','12:17'],
  BV1b54y117KG:['列表推导式','12:42'],
  BV1RS4y1r7oq:['函数的定义与调用','9:56'],
  BV1Gu411Q7JV:['装饰器超详细教学','11:14'],
  BV1BT4y1P7nn:['迭代器与生成器','19:25'],
  BV1WQtmzcEn9:['对象与类入门','16:56'],
  BV1ZW4y127Vp:['类与继承','7:51'],
  BV1b84y1e7hG:['魔术方法基础','7:50'],
  BV1H4411o7j8:['try / except 异常','14:50'],
  BV1mitYevEiK:['with 上下文管理器','8:15'],
  BV1ha411g79T:['文件读写','9:43'],
  BV1jP1LYxEoo:['标准库入门','10:39'],
  BV1da4y1p7iZ:['正则表达式入门','10:36'],
  BV1p2ZWBHEqQ:['JSON 与文件交互','13:43'],
  BV13F411g7CD:['元类 metaclass','8:19'],
  BV1tF14BTESN:['描述符概念','9:37'],
  BV1tt411n7Bv:['变量与内存引用','4:09'],
  BV1oa411b7c9:['asyncio 与协程','15:12'],
  BV1jW411Y7Wj:['多线程 Threading','36:31'],
  BV1bK411A7tV:['并发编程实战','1:38:29'],
  BV1hJ4m1777G:['弄懂 GIL','13:48'],
  BV1V7411n7CM:['理解虚拟环境','15:34'],
  BV13WGHz8EEz:['从 pip 到 uv','15:43'],
  BV1sW81zbEkD:['类型注解的价值','11:15'],
  BV1SV4i6WE7H:['星号参数与解包','14:04'],
  BV12E411F7yS:['*args 与 **kwargs','20:53'],
  BV1Dy421e77b:['变量作用域','7:16'],
  BV1jt421c7yN:['从迭代器到生成器','12:37'],
  BV1TR4y1V7NV:['@dataclasses','8:55'],
  BV1H84y1T7mx:['实例方法与类方法','11:10'],
  BV113ixBqEcS:['pathlib 读文件','16:24'],
  BV1NQ4y1J7VG:['时间处理 datetime','10:53'],
  BV1jv411z73x:['os / sys 模块','20:42'],
  BV1wm4y1T7bh:['py-spy 性能分析','4:43'],
  BV1gxArztEjk:['pytest 快速上手','12:14'],
  BV1R64y1u7zX:['NumPy 基础教程','13 集'],
  BV1pH6uBhEpm:['Pandas 数据分析入门','44 集'],
  BV1XALuzKEwL:['FastAPI 框架入门','教程']
};

const VIDEO_GUIDES = {
  syntax:['BV1axfSYLEVk','BV1KN4y1D7Aw','BV1Qu41117WB'],
  data:['BV1TE411o729','BV1Av7DzVEse','BV1b54y117KG'],
  func:['BV1RS4y1r7oq','BV1Gu411Q7JV','BV1BT4y1P7nn'],
  oop:['BV1WQtmzcEn9','BV1ZW4y127Vp','BV1b84y1e7hG'],
  error:['BV1H4411o7j8','BV1mitYevEiK','BV1ha411g79T'],
  stdlib:['BV1jP1LYxEoo','BV1da4y1p7iZ','BV1p2ZWBHEqQ'],
  internals:['BV13F411g7CD','BV1tF14BTESN','BV1tt411n7Bv'],
  concurrency:['BV1oa411b7c9','BV1jW411Y7Wj','BV1hJ4m1777G'],
  engineering:['BV1V7411n7CM','BV13WGHz8EEz','BV1sW81zbEkD'],
  libs:['BV1R64y1u7zX','BV1pH6uBhEpm','BV1XALuzKEwL'],
  ...EXTRA_VIDEO_GUIDES
};

const VIDEO_NODE = {
  str:'BV1KN4y1D7Aw', loop:'BV1Qu41117WB', comp:'BV1b54y117KG', unpack:'BV1SV4i6WE7H',
  dict:'BV1Av7DzVEse',
  args:'BV12E411F7yS', scope:'BV1Dy421e77b', iter:'BV1BT4y1P7nn', gen:'BV1jt421c7yN', deco:'BV1Gu411Q7JV',
  inherit:'BV1ZW4y127Vp', dunder:'BV1b84y1e7hG', dataclass:'BV1TR4y1V7NV', clsmethod:'BV1H84y1T7mx',
  with:'BV1mitYevEiK', file:'BV1ha411g79T', pathlib:'BV113ixBqEcS',
  datetime:'BV1NQ4y1J7VG', json:'BV1p2ZWBHEqQ', re:'BV1da4y1p7iZ', ossys:'BV1jv411z73x',
  desc:'BV1tF14BTESN', meta:'BV13F411g7CD', mem:'BV1tt411n7Bv',
  gil:'BV1hJ4m1777G', thread:'BV1jW411Y7Wj', proc:'BV1bK411A7tV', async:'BV1oa411b7c9', prof:'BV1wm4y1T7bh',
  pytest:'BV1gxArztEjk', pkg:'BV13WGHz8EEz', typing:'BV1sW81zbEkD',
  numpy:'BV1R64y1u7zX', pandas:'BV1pH6uBhEpm', fastapi:'BV1XALuzKEwL',
  ...EXTRA_VIDEO_NODE
};

const NODES = [
  /* ---- 语法基础 ---- */
  {id:'var', name:'变量与对象', en:'Variables & Objects', c:'syntax', level:1, src:'doc',
   desc:'变量不是装值的盒子，而是贴在对象上的名字。赋值只建立引用，a = b 不会复制对象；删除名字也不会回收仍被引用的对象。',
   code:String.raw`a = [1, 2]
b = a            # 同一个列表
b.append(3)
print(a)         # [1, 2, 3]

del b            # 只删除名字
print(a)         # 列表仍然存在`,
   warn:'对可变对象，别名会共享修改；需要独立副本时显式 copy。'},
  {id:'types', name:'数据类型', en:'Built-in Types', c:'syntax', level:1, src:'doc',
   desc:'int、float、bool、str、None 是最常用的内置类型。一切值都是对象，type() 看类型，isinstance() 判断兼容关系；3.15 还加入了内置 sentinel，用于表达“未提供/缺失”。',
   code:String.raw`print(type(3 / 2))            # <class 'float'>
print(isinstance(True, int))  # True（bool 是 int 子类）
print(bool(0), bool(""), bool([]))  # False False False

MISSING = sentinel("MISSING")  # 3.15+
print(MISSING)                 # MISSING`,
   warn:'bool 是 int 的子类，True == 1；判断 None 用 is None，sentinel 也用 is 比较，不要用 ==。'},
  {id:'operators', name:'运算符', en:'Operators', c:'syntax', level:1, src:'doc',
   desc:'算术、比较、逻辑与位运算共享一套优先级。// 向下取整，% 的符号跟随除数，and / or 会短路并返回操作数本身。',
   code:String.raw`print(7 // 2, -7 // 2)   # 3 -4
print(2 ** 10)             # 1024
print(0 or "fallback")     # fallback
print(1 < 2 < 3)           # 链式比较`,
   warn:'/ 永远返回 float；and / or 返回的是操作数，不要拿它当严格布尔值。'},
  {id:'str', name:'字符串', en:'Strings', c:'syntax', level:1, src:'doc',
   desc:'字符串是不可变的 Unicode 序列。f-string 直接插值；3.14 起 t-string 会在合并前暴露静态片段与插值，适合模板引擎与安全转义。',
   code:String.raw`name = "世界"
tpl = t"你好，{name}！"      # 3.14+
print(tpl.strings)           # ('你好，', '！')
print(tpl.values)            # ('世界',)
print(f"你好，{name}！")`,
   warn:'t-string 需要 Python 3.14+；旧版本用 f-string。大量拼接先收集到列表，再用 join。'},
  {id:'control', name:'条件与匹配', en:'Control Flow', c:'syntax', level:1, src:'doc',
   desc:'if / elif / else 依据真值分支；3.10 起可用 match / case 做结构化匹配，比一长串 elif 更清晰。',
   code:String.raw`def kind(x):
    match x:
        case 0 | 1:
            return "small"
        case int(n) if n > 100:
            return "big"
        case _:
            return "other"`,
   warn:'== 比较值，is 比较身份；判断 None 用 is None。'},
  {id:'loop', name:'循环', en:'Loops', c:'syntax', level:1, src:'doc',
   desc:'for 遍历任何可迭代对象，while 依赖条件。enumerate 同时拿索引，zip 并行遍历，for-else 在未 break 时执行。',
   code:String.raw`for i, name in enumerate(["a", "b"], start=1):
    print(i, name)

for x in range(3):
    if x == 1:
        break
else:
    print("不会执行")`,
   warn:'遍历列表时增删元素会跳过元素，先复制或构建新列表。'},
  {id:'comp', name:'推导式', en:'Comprehensions', c:'syntax', level:2, src:'doc',
   desc:'列表、字典、集合推导式用一行完成映射与过滤；3.15 起还可对可迭代对象使用 * / ** 解包，扁平合并多层结构。',
   code:String.raw`squares = [x * x for x in range(10) if x % 2 == 0]
lookup = {name: len(name) for name in ["py", "java"]}

lists = [[1, 2], [3, 4], [5]]
print([*L for L in lists])   # 3.15+，扁平化为 [1, 2, 3, 4, 5]`,
   warn:'嵌套超过两层就改用普通循环；3.15 的解包语法可读性更高，但别把推导式写成压缩包。'},
  {id:'unpack', name:'解包', en:'Unpacking', c:'syntax', level:2, src:'doc',
   desc:'解包把序列拆进多个名字，*rest 收集剩余元素；函数调用中的 * 与 ** 把序列和字典展开成参数。',
   code:String.raw`first, *rest = [1, 2, 3, 4]
a, b = b, a                       # 交换
print({**{"x": 1}, **{"y": 2}})   # 合并字典

def f(*args, **kwargs):
    print(args, kwargs)`,
   warn:'解包要求元素数量匹配；函数签名里 *args 必须排在 **kwargs 之前。'},

  /* ---- 数据结构 ---- */
  {id:'list', name:'列表', en:'List', c:'data', level:1, src:'doc',
   desc:'列表是有序可变序列，尾部追加与弹出是 O(1)，头部插入或删除要搬移元素，是 O(n)。',
   code:String.raw`nums = [3, 1, 2]
nums.append(4)
nums.sort()
print(nums)        # [1, 2, 3, 4]
print(nums[-1])    # 4
nums[0:2] = [0]    # 切片赋值`,
   warn:'pop(0) 与 insert(0, x) 都是 O(n)；需要队列请用 collections.deque。'},
  {id:'tuple', name:'元组', en:'Tuple', c:'data', level:1, src:'doc',
   desc:'元组不可变，适合表达固定结构的记录与多返回值；元素可哈希时，元组本身也能作为字典键。',
   code:String.raw`point = (3, 4)
x, y = point
print(point[0])
print((1, 2) + (3,))   # 拼接
one = (42,)            # 单元素元组`,
   warn:'单元素元组必须写 (x,)；包含列表的元组不可哈希。'},
  {id:'dict', name:'字典', en:'Dict', c:'data', level:2, src:'doc',
   desc:'字典是哈希表，按键 O(1) 存取，3.7 起保持插入顺序。get 提供缺省值，| 运算符合并两个字典；3.15 起还有不可变、可哈希的 frozendict。',
   code:String.raw`user = {"name": "Ada", "lang": "Python"}
print(user.get("age", 0))     # 0
user |= {"age": 36}           # 3.9+

config = frozendict(host="0.0.0.0", port=8080)  # 3.15+
print(config["host"])`,
   warn:'键必须可哈希；frozendict 不是 dict 子类，类型判断用 collections.abc.Mapping。'},
  {id:'set', name:'集合', en:'Set', c:'data', level:2, src:'doc',
   desc:'集合存储不重复元素，成员判断平均 O(1)，支持并、交、差等集合运算，常用于去重与关系判断。',
   code:String.raw`a = {1, 2, 3}
b = {3, 4}
print(a | b, a & b, a - b)
print(2 in a)
print(list({1, 1, 2}))   # [1, 2]`,
   warn:'空集合写作 set()，{} 是空字典；集合元素必须可哈希。'},
  {id:'slice', name:'切片', en:'Slicing', c:'data', level:1, src:'doc',
   desc:'切片 seq[start:stop:step] 取半开区间，负索引从尾部计数，负步长反向遍历，结果总是新对象。',
   code:String.raw`s = "Python"
print(s[0:2])    # Py
print(s[-3:])    # hon
print(s[::-1])   # nohtyP
print([1, 2, 3, 4][1:4:2])  # [2, 4]`,
   warn:'切片只做浅拷贝；负步长时 start 与 stop 的方向容易算错。'},
  {id:'sort', name:'排序与 key', en:'Sorting', c:'data', level:2, src:'doc',
   desc:'sorted 返回新列表，list.sort 原地排序；两者都稳定，key 指定排序依据，复杂规则可返回元组。',
   code:String.raw`rows = [("b", 2), ("a", 3), ("c", 1)]
print(sorted(rows, key=lambda r: r[1]))
print(sorted(rows, key=lambda r: (-r[1], r[0])))
words = ["Python", "go", "Rust"]
print(sorted(words, key=str.lower))`,
   warn:'Python 3 不允许 int 与 str 直接比较；多级排序用元组 key 更清晰。'},
  {id:'copy', name:'浅拷贝与深拷贝', en:'Copying', c:'data', level:2, src:'doc',
   desc:'赋值只增加引用；copy.copy 与切片、dict() 都是浅拷贝，copy.deepcopy 递归复制嵌套结构。',
   code:String.raw`import copy
a = [[1], [2]]
b = a.copy()        # 浅拷贝
b[0].append(9)
print(a)            # [[1, 9], [2]]
c = copy.deepcopy(a)`,
   warn:'浅拷贝共享内层对象；deepcopy 更慢，也要注意不可复制对象。'},

  /* ---- 函数与迭代 ---- */
  {id:'def', name:'函数定义', en:'Functions', c:'func', level:1, src:'doc',
   desc:'def 创建函数对象，函数是一等公民，可以赋值、传参、返回。没有 return 时返回 None。',
   code:String.raw`def greet(name: str = "world") -> str:
    """返回问候语。"""
    return f"hello, {name}"

f = greet
print(f("Python"))`,
   warn:'打印与返回不同；函数体在调用时才执行，定义时只创建对象。'},
  {id:'args', name:'参数传递', en:'Arguments', c:'func', level:2, src:'doc',
   desc:'参数分为位置、关键字、默认、可变四类；*args 收集多余位置参数，**kwargs 收集多余关键字参数，/ 与 * 可限制传参方式。',
   code:String.raw`def request(url, /, *, timeout=3, **options):
    print(url, timeout, options)

request("https://x", timeout=5, retries=2)`,
   warn:'默认参数在定义时求值一次，可变默认值会被所有调用共享。'},
  {id:'scope', name:'作用域与闭包', en:'Scope & Closure', c:'func', level:2, src:'doc',
   desc:'Python 按 LEGB 查找名字：局部、闭包、全局、内置。nonlocal 修改闭包变量，global 修改模块变量。',
   code:String.raw`def counter():
    n = 0
    def inc():
        nonlocal n
        n += 1
        return n
    return inc

c = counter()
print(c(), c())   # 1 2`,
   warn:'闭包捕获变量而非值；循环里创建函数要显式绑定当前值。'},
  {id:'fp', name:'函数式与 lambda', en:'Functional Tools', c:'func', level:2, src:'doc',
   desc:'函数可作为参数与返回值。lambda 适合短小的内联函数，map / filter / sorted 的 key 都以函数为参数。',
   code:String.raw`from functools import partial
nums = ["10", "2", "33"]
print(sorted(nums, key=int))
add10 = partial(lambda a, b: a + b, 10)
print(add10(5))`,
   warn:'lambda 只能写单个表达式；需要文档、断言或复用时就写成 def。'},
  {id:'iter', name:'迭代器', en:'Iterators', c:'func', level:2, src:'doc',
   desc:'迭代器实现 __iter__ 与 __next__，用尽后抛 StopIteration。for 循环本质上就是不断调用 next。',
   code:String.raw`it = iter([1, 2, 3])
print(next(it))        # 1
print(next(it, None))  # 2
for x in it:
    print(x)           # 3`,
   warn:'迭代器只能消费一次，再次遍历要重新创建；不要同时用两个循环读同一个迭代器。'},
  {id:'gen', name:'生成器', en:'Generators', c:'func', level:2, src:'doc',
   desc:'含 yield 的函数返回生成器，按需产出值，适合大文件、无限序列与流水线处理。',
   code:String.raw`def read_lines(path):
    with open(path, encoding="utf-8") as f:
        for line in f:
            yield line.rstrip()

lines = (ln for ln in read_lines("data.txt") if ln)
print(next(lines))`,
   warn:'调用生成器函数不会执行函数体，首次 next 才开始；生成器不能重复使用。'},
  {id:'deco', name:'装饰器', en:'Decorators', c:'func', level:3, src:'flb',
   desc:'装饰器是接收函数并返回新函数的高阶函数，在导入时完成包装，常用于日志、计时、缓存与权限。',
   code:String.raw`from functools import wraps

def timed(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        print("call", fn.__name__)
        return fn(*args, **kwargs)
    return wrapper

@timed
def work():
    return 42`,
   warn:'忘记 functools.wraps 会丢失函数名与文档；装饰器在定义时执行，不是调用时。'},
  {id:'recur', name:'递归', en:'Recursion', c:'func', level:2, src:'doc',
   desc:'递归用函数自身分解问题，必须有基线条件；Python 默认递归深度约 1000，深递归应改为迭代。',
   code:String.raw`def factorial(n):
    if n <= 1:          # 基线
        return 1
    return n * factorial(n - 1)

print(factorial(5))    # 120`,
   warn:'递归过深会 RecursionError；重复子问题用缓存，线性递归可先改写成循环。'},

  /* ---- 面向对象 ---- */
  {id:'class', name:'类与实例', en:'Classes', c:'oop', level:2, src:'doc',
   desc:'class 定义类型，__init__ 初始化实例，self 指向实例本身。类属性共享，实例属性各自独立。',
   code:String.raw`class Account:
    bank = "PY"                # 类属性

    def __init__(self, owner, balance=0):
        self.owner = owner     # 实例属性
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount
        return self.balance`,
   warn:'可变类属性会被所有实例共享；修改实例属性前先想清楚它属于谁。'},
  {id:'inherit', name:'继承与多态', en:'Inheritance', c:'oop', level:2, src:'flb',
   desc:'子类继承父类的属性与方法，可重写并用 super() 调用父类实现；多继承按 C3 线性化确定 MRO。',
   code:String.raw`class Animal:
    def speak(self):
        return "..."

class Dog(Animal):
    def speak(self):
        return "woof"

print(Dog().speak())
print(Dog.__mro__)`,
   warn:'优先组合而非继承；多继承时先看 __mro__，避免菱形调用混乱。'},
  {id:'dunder', name:'魔术方法', en:'Dunder Methods', c:'oop', level:3, src:'flb',
   desc:'双下划线方法把对象接入语言协议：__repr__ 调试展示，__eq__ 定义相等，__len__、__iter__、__enter__ 各司其职。',
   code:String.raw`class Vec:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __repr__(self):
        return f"Vec({self.x}, {self.y})"

    def __eq__(self, other):
        return (self.x, self.y) == (other.x, other.y)`,
   warn:'定义 __eq__ 会让 __hash__ 变为 None；需要作为键时显式实现 __hash__。'},
  {id:'prop', name:'属性管理', en:'Properties', c:'oop', level:2, src:'flb',
   desc:'@property 把方法变成属性访问，可在不改变调用方代码的前提下加入校验、缓存与计算逻辑。',
   code:String.raw`class Temperature:
    def __init__(self, celsius):
        self._celsius = celsius

    @property
    def fahrenheit(self):
        return self._celsius * 9 / 5 + 32

    @fahrenheit.setter
    def fahrenheit(self, value):
        self._celsius = (value - 32) * 5 / 9`,
   warn:'setter 里给同名属性赋值会无限递归；内部改用 _name 存储。'},
  {id:'dataclass', name:'数据类', en:'Dataclasses', c:'oop', level:2, src:'doc',
   desc:'@dataclass 根据字段注解自动生成 __init__、__repr__ 与 __eq__，适合承载数据的轻量类型。',
   code:String.raw`from dataclasses import dataclass, field

@dataclass(frozen=True)
class Point:
    x: int
    y: int = 0
    tags: list[str] = field(default_factory=list)

p = Point(1, 2)
print(p)`,
   warn:'可变默认值必须用 default_factory；frozen=True 的对象不可再赋值。'},
  {id:'clsmethod', name:'类方法与静态方法', en:'classmethod & staticmethod', c:'oop', level:2, src:'cookbook',
   desc:'@classmethod 收到类而非实例，常用于替代构造器；@staticmethod 不绑定类或实例，只是命名空间内的普通函数。',
   code:String.raw`class User:
    def __init__(self, name):
        self.name = name

    @classmethod
    def from_json(cls, data):
        return cls(data["name"])

    @staticmethod
    def valid(name):
        return bool(name.strip())`,
   warn:'classmethod 的首参是 cls；继承时用 cls(...) 才能返回正确的子类。'},

  /* ---- 异常与资源 ---- */
  {id:'try', name:'异常处理', en:'Exceptions', c:'error', level:2, src:'doc',
   desc:'try / except 捕获异常，else 在无异常时执行，finally 无论成败都执行；raise ... from 保留异常链。',
   code:String.raw`try:
    value = int("abc")
except ValueError as exc:
    print("bad input:", exc)
else:
    print("ok", value)
finally:
    print("done")`,
   warn:'不要用裸 except 吞掉所有异常；捕获具体类型并保留 traceback。'},
  {id:'exc', name:'自定义异常', en:'Custom Errors', c:'error', level:2, src:'doc',
   desc:'自定义异常继承 Exception，按业务建立层级，让调用方能精确捕获并携带上下文信息。',
   code:String.raw`class AppError(Exception):
    """应用异常基类。"""

class NotFound(AppError):
    def __init__(self, key):
        super().__init__(f"missing: {key}")
        self.key = key

try:
    raise NotFound("user:1")
except AppError as exc:
    print(exc.key)`,
   warn:'异常类命名以 Error 结尾；不要继承 BaseException，那是系统退出信号的领地。'},
  {id:'with', name:'上下文管理器', en:'Context Managers', c:'error', level:2, src:'flb',
   desc:'上下文管理器保证进入与退出成对发生，with 块结束或异常时都会执行清理，常用于文件、锁、连接。',
   code:String.raw`from contextlib import contextmanager

@contextmanager
def session():
    print("open")
    try:
        yield {"ok": True}
    finally:
        print("close")

with session() as s:
    print(s)`,
   warn:'__exit__ 返回 True 会吞掉异常；自定义资源要确保 finally 中释放。'},
  {id:'file', name:'文件读写', en:'File I/O', c:'error', level:1, src:'doc',
   desc:'open 返回文件对象，文本模式要显式指定 encoding；逐行迭代适合大文件，避免一次 read 全部内容。',
   code:String.raw`with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("第一行\n第二行\n")

with open("notes.txt", encoding="utf-8") as f:
    for line in f:
        print(line.rstrip())`,
   warn:'始终指定 encoding="utf-8"；写入后要关闭或使用 with，否则内容可能未落盘。'},
  {id:'pathlib', name:'路径与 pathlib', en:'pathlib', c:'error', level:1, src:'doc',
   desc:'pathlib.Path 用对象表示路径，/ 拼接、exists、glob、read_text 等方法让文件系统操作更安全清晰。',
   code:String.raw`from pathlib import Path

root = Path("data")
root.mkdir(exist_ok=True)
p = root / "config.json"
p.write_text("{}", encoding="utf-8")
print(p.suffix, p.stem, p.exists())`,
   warn:'Path 与字符串不能直接用 + 拼接；跨平台路径统一交给 pathlib。'},

  /* ---- 标准库 ---- */
  {id:'collections', name:'collections', en:'Specialized Containers', c:'stdlib', level:2, src:'doc',
   desc:'collections 提供 Counter、defaultdict、deque、namedtuple 等专用容器，用合适结构替代手工胶水代码。',
   code:String.raw`from collections import Counter, defaultdict, deque

print(Counter("banana").most_common(2))
groups = defaultdict(list)
groups["py"].append("django")
q = deque([1, 2]); q.appendleft(0); q.pop()`,
   warn:'defaultdict 读取缺失键会创建默认值，可能悄悄膨胀；deque 适合两端操作，不适合随机索引。'},
  {id:'itertools', name:'itertools', en:'Iterator Building Blocks', c:'stdlib', level:2, src:'cookbook',
   desc:'itertools 用惰性迭代器组合数据流：chain 连接、islice 截取、groupby 分组、product 笛卡尔积。',
   code:String.raw`from itertools import chain, islice, groupby

print(list(chain([1, 2], [3])))
print(list(islice(range(100), 3)))
rows = sorted([("a", 1), ("a", 2), ("b", 3)])
for key, group in groupby(rows, key=lambda r: r[0]):
    print(key, len(list(group)))`,
   warn:'groupby 只合并相邻元素，先按同一 key 排序；迭代器一旦消费就无法回退。'},
  {id:'datetime', name:'datetime', en:'Dates & Times', c:'stdlib', level:2, src:'doc',
   desc:'datetime 处理日期与时间，timedelta 表示时间差；带 tzinfo 的 aware 时间才能安全跨时区比较。',
   code:String.raw`from datetime import datetime, timedelta, timezone

now = datetime.now(timezone.utc)
print(now.isoformat())
print(now + timedelta(days=7))
print(now.strftime("%Y-%m-%d %H:%M"))`,
   warn:'naive 与 aware 时间不能直接比较；跨时区存储统一用 UTC，展示时再转换。'},
  {id:'json', name:'json', en:'JSON', c:'stdlib', level:1, src:'doc',
   desc:'json 在 Python 对象与 JSON 文本之间转换，dumps / loads 处理字符串，dump / load 直接读写文件。',
   code:String.raw`import json

data = {"name": "Ada", "tags": ["py"], "active": True}
text = json.dumps(data, ensure_ascii=False, indent=2)
print(json.loads(text)["name"])`,
   warn:'JSON 没有元组和日期类型；日期需自定义 default，元组会写成数组。'},
  {id:'re', name:'正则表达式', en:'Regular Expressions', c:'stdlib', level:2, src:'cookbook',
   desc:'re 用正则做匹配、查找与替换；预编译 Pattern 复用更快，命名分组让提取结果更可读。',
   code:String.raw`import re

pattern = re.compile(r"(?P<year>\d{4})-(?P<month>\d{2})")
m = pattern.search("date: 2026-12")
print(m.group("year"), m.group("month"))
print(pattern.sub(r"\g<month>/\g<year>", "2026-12"))`,
   warn:'贪婪匹配会吃掉过多字符，必要时用非贪婪或更精确的字符类；复杂正则要写测试。'},
  {id:'ossys', name:'os 与 sys', en:'os & sys', c:'stdlib', level:1, src:'doc',
   desc:'os 面向操作系统与环境，sys 面向解释器本身：环境变量、命令行参数、平台判断都在这里。',
   code:String.raw`import os, sys

print(os.getenv("HOME"))
print(sys.version_info[:2])
print(sys.argv[1:])
print(os.cpu_count())`,
   warn:'路径拼接用 pathlib 或 os.path，不要手写斜杠；修改环境变量只影响当前进程。'},
  {id:'arg', name:'命令行参数', en:'argparse', c:'stdlib', level:2, src:'doc',
   desc:'argparse 把命令行参数解析成命名空间，支持类型转换、默认值、子命令与自动帮助。',
   code:String.raw`import argparse

parser = argparse.ArgumentParser()
parser.add_argument("path")
parser.add_argument("--limit", type=int, default=10)
args = parser.parse_args()
print(args.path, args.limit)`,
   warn:'位置参数与可选参数的顺序会影响解析；给每个参数写 help，脚本才可交付。'},

  /* ---- 进阶机制 ---- */
  {id:'desc', name:'描述符', en:'Descriptors', c:'internals', level:3, src:'flb',
   desc:'描述符是实现了 __get__ / __set__ 的类属性，property、方法、classmethod 的底层都建立在描述符协议上。',
   code:String.raw`class Positive:
    def __set_name__(self, owner, name):
        self.name = "_" + name

    def __get__(self, obj, owner=None):
        return getattr(obj, self.name)

    def __set__(self, obj, value):
        if value <= 0:
            raise ValueError("must be positive")
        setattr(obj, self.name, value)`,
   warn:'描述符只有定义在类上才生效；实例字典会遮蔽非数据描述符。'},
  {id:'meta', name:'元类', en:'Metaclasses', c:'internals', level:3, src:'cpython',
   desc:'元类是类的类，type 负责创建类对象；__init_subclass__ 与类装饰器通常比自定义元类更轻。',
   code:String.raw`class Registry(type):
    models = {}
    def __new__(mcls, name, bases, ns):
        cls = super().__new__(mcls, name, bases, ns)
        if name != "Base":
            mcls.models[name] = cls
        return cls

class Base(metaclass=Registry):
    pass`,
   warn:'元类是最后手段；优先 __init_subclass__、装饰器或显式注册表。'},
  {id:'dyn', name:'动态属性', en:'Dynamic Attributes', c:'internals', level:3, src:'cpython',
   desc:'__getattr__ 在常规属性查找失败后触发，__setattr__ 拦截所有赋值；__slots__ 可限制属性并节省内存。',
   code:String.raw`class Config:
    __slots__ = ("data",)

    def __init__(self):
        object.__setattr__(self, "data", {})

    def __getattr__(self, name):
        try:
            return self.data[name]
        except KeyError:
            raise AttributeError(name) from None`,
   warn:'__getattr__ 里访问 self.xxx 可能再次触发自身，造成无限递归；内部状态走 object.__getattribute__。'},
  {id:'mem', name:'内存管理', en:'Memory & GC', c:'internals', level:3, src:'cpython',
   desc:'CPython 以引用计数为主、循环垃圾回收为辅；对象没有引用后被回收，weakref 可持有不增加计数的引用。',
   code:String.raw`import sys, weakref

class Node:
    pass

a = Node()
print(sys.getrefcount(a))   # 调用本身会多一个临时引用
ref = weakref.ref(a)
print(ref() is a)
del a
print(ref())                # None`,
   warn:'循环引用需要 gc 介入；__del__ 不应依赖确定的执行时机。'},
  {id:'enc', name:'编码与字节', en:'Text & Bytes', c:'internals', level:2, src:'doc',
   desc:'str 是 Unicode 文本，bytes 是原始字节。3.15 起未指定 encoding 的 I/O 默认使用 UTF-8（PEP 686），跨版本代码仍建议显式声明。',
   code:String.raw`text = "知识"
raw = text.encode("utf-8")
print(raw.decode("utf-8"))

with open("note.txt", "w", encoding="utf-8") as f:
    f.write(text)`,
   warn:'文本与字节不能直接拼接；默认编码会随版本变化，文件读写显式写 encoding 最稳。'},

  /* ---- 并发与性能 ---- */
  {id:'gil', name:'GIL', en:'Global Interpreter Lock', c:'concurrency', level:3, src:'cpython',
   desc:'CPython 默认仍有全局解释器锁，同一时刻只有一个线程执行字节码；3.13 起提供 free-threaded 构建，3.15 又为其补齐稳定 ABI（PEP 803/820）。',
   code:String.raw`import threading

def work():
    total = 0
    for i in range(10_000_000):
        total += i
    return total

# 默认构建下，多线程不会让纯 Python 计算变快
t = threading.Thread(target=work)
t.start(); t.join()`,
   warn:'GIL 是 CPython 实现细节；free-threaded 需单独安装，三方扩展兼容性要先验证。'},
  {id:'thread', name:'线程', en:'Threading', c:'concurrency', level:2, src:'doc',
   desc:'threading 适合 IO 等待型任务；共享可变状态用 Lock 保护，线程池用 futures 管理生命周期。',
   code:String.raw`from concurrent.futures import ThreadPoolExecutor

def fetch(url):
    return f"done {url}"

with ThreadPoolExecutor(max_workers=4) as pool:
    results = list(pool.map(fetch, ["a", "b", "c"]))
print(results)`,
   warn:'共享状态要加锁；死锁常来自多把锁的获取顺序不一致。'},
  {id:'proc', name:'多进程', en:'Multiprocessing', c:'concurrency', level:2, src:'doc',
   desc:'multiprocessing 为每个进程提供独立解释器与内存，绕过 GIL，适合 CPU 密集计算与隔离任务。',
   code:String.raw`from multiprocessing import Pool

def square(x):
    return x * x

if __name__ == "__main__":
    with Pool(4) as pool:
        print(pool.map(square, range(8)))`,
   warn:'子进程有独立内存，传参需可序列化；Windows 使用 spawn，入口要放在 __main__ 保护下。'},
  {id:'async', name:'协程与 asyncio', en:'Async / Await', c:'concurrency', level:3, src:'flb',
   desc:'async / await 在单线程事件循环上并发处理大量 IO；await 时让出控制权，而不是阻塞线程。',
   code:String.raw`import asyncio

async def fetch(name, delay):
    await asyncio.sleep(delay)
    return name

async def main():
    results = await asyncio.gather(
        fetch("a", 0.2), fetch("b", 0.1)
    )
    print(results)

asyncio.run(main())`,
   warn:'协程里调用 time.sleep 或同步 IO 会卡住整个事件循环，改用 asyncio 或线程池。'},
  {id:'cache', name:'缓存', en:'Caching', c:'concurrency', level:2, src:'cookbook',
   desc:'functools.lru_cache 缓存纯函数结果，适合重复计算；也可用字典手工实现带失效策略的缓存。',
   code:String.raw`from functools import lru_cache

@lru_cache(maxsize=128)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(50))
print(fib.cache_info())`,
   warn:'缓存键必须可哈希；缓存会持有对象引用，长期运行的服务要设置上限或过期。'},
  {id:'prof', name:'性能剖析', en:'Profiling', c:'concurrency', level:2, src:'cookbook',
   desc:'先用 timeit 做微基准，再用 cProfile 找热点。3.15 新增 profiling 包：profiling.tracing 做确定性调用追踪，profiling.sampling（Tachyon）可低开销采样运行中的进程。',
   code:String.raw`import cProfile, pstats

def slow():
    return sum(i * i for i in range(200_000))

cProfile.run("slow()", "out.prof")
pstats.Stats("out.prof").sort_stats("cumtime").print_stats(5)`,
   warn:'先测量再优化；微基准要避免计时噪声。3.15 起 cProfile 是 profiling.tracing 的兼容别名。'},

  /* ---- 工程实践 ---- */
  {id:'venv', name:'虚拟环境', en:'Virtual Environments', c:'engineering', level:1, src:'doc',
   desc:'虚拟环境为项目隔离解释器与依赖，requirements 或锁文件保证他人可以复现同一套版本。',
   code:String.raw`python -m venv .venv
# Windows
.venv\Scripts\activate
# macOS / Linux
source .venv/bin/activate

pip install requests
pip freeze > requirements.txt`,
   warn:'不要在系统 Python 里直接装项目依赖；依赖要锁版本，避免“我这能跑”。'},
  {id:'pkg', name:'项目结构与打包', en:'Packaging', c:'engineering', level:2, src:'doc',
   desc:'pyproject.toml 描述项目元数据、依赖与构建后端；src 布局把源码与测试、配置分离。3.15 起可用 lazy import 把重依赖推迟到首次访问，缩短启动时间。',
   code:String.raw`# pyproject.toml
[project]
name = "demo"
version = "0.1.0"
requires-python = ">=3.15"
dependencies = ["httpx>=0.27"]

[project.scripts]
demo = "demo.cli:main"`,
   warn:'包名不要与标准库同名；lazy import 只能写在模块顶层，不能放进函数或 try 块。'},
  {id:'pytest', name:'测试', en:'Testing with pytest', c:'engineering', level:2, src:'doc',
   desc:'pytest 用 assert 写断言，fixture 管理准备与清理，parametrize 复用多组用例，插件生态覆盖覆盖率与并行。',
   code:String.raw`import pytest

def add(a, b):
    return a + b

@pytest.mark.parametrize("a,b,want", [(1, 2, 3), (0, 0, 0)])
def test_add(a, b, want):
    assert add(a, b) == want`,
   warn:'测试要独立可重复；不要依赖执行顺序、真实网络或本地残留状态。'},
  {id:'pep8', name:'代码风格', en:'PEP 8', c:'engineering', level:1, src:'pep8',
   desc:'PEP 8 规定命名、缩进、行宽与空行等风格约定；black、ruff 把风格交给工具，评审专注逻辑。',
   code:String.raw`# 模块、函数、变量：lower_snake
# 类：CapWords
# 常量：UPPER_SNAKE

def load_config(path: str) -> dict:
    with open(path, encoding="utf-8") as f:
        return {}`,
   warn:'风格统一靠工具自动执行，而不是靠记忆和 review 争论。'},
  {id:'typing', name:'类型注解', en:'Type Hints', c:'engineering', level:2, src:'pep484',
   desc:'类型注解描述参数与返回值；3.12 起有 type 别名与 PEP 695 泛型语法，3.14 起注解默认延迟求值，3.15 又加入 TypedDict 额外项与 TypeForm。',
   code:String.raw`from typing import Protocol

type UserId = int          # 3.12+

class Reader(Protocol):
    def read(self) -> str: ...

def load(reader: Reader) -> str:
    return reader.read()

def find(items: list[str], key: str) -> str | None:
    return next((x for x in items if x == key), None)`,
   warn:'注解默认不在运行时检查；大型项目用 mypy / pyright 等工具做静态验证。'},
  {id:'log', name:'日志与调试', en:'Logging & Debugging', c:'engineering', level:2, src:'doc',
   desc:'logging 按级别输出结构化日志，handler 决定去向，pdb / breakpoint 用于定位运行时状态。',
   code:String.raw`import logging

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(name)s %(message)s",
)
log = logging.getLogger("app")
log.info("started")
breakpoint()  # 运行时进入 pdb`,
   warn:'不要用 print 做生产日志；日志要控制级别，避免泄露密钥与个人信息。'},

  /* ---- Python 库星系 ---- */
  {id:'numpy', name:'NumPy', en:'Numerical Python', c:'libs', level:2, src:'pypi',
   desc:'ndarray 把同类型数值放进连续内存，向量化运算通常比 Python 循环快一个数量级；Pandas、SciPy、PyTorch 都建立在它之上。',
   code:String.raw`import numpy as np
a = np.array([1, 2, 3])
print(a * 2)      # [2 4 6]
print(a.mean())   # 2.0`,
   warn:'形状不匹配时先检查广播规则；逐元素 Python 循环通常比向量化慢。'},
  {id:'pandas', name:'Pandas', en:'Data Analysis', c:'libs', level:2, src:'pypi',
   desc:'DataFrame 是带行索引和列名的二维表，适合清洗、筛选、分组与合并；read_csv / to_csv 让表格数据进出很直接。',
   code:String.raw`import pandas as pd
df = pd.DataFrame({
    "name": ["Ada", "Lin"],
    "score": [92, 88],
})
print(df[df.score > 90])`,
   warn:'避免链式赋值；改列用 df.loc[:, "col"] 或 .assign()，留意 SettingWithCopyWarning。'},
  {id:'polars', name:'Polars', en:'Fast DataFrames', c:'libs', level:3, src:'pypi',
   desc:'Polars 用 Rust 实现、以 Arrow 为内存格式，支持惰性执行与多线程；大表聚合常比 Pandas 更省内存。',
   code:String.raw`import polars as pl
df = pl.DataFrame({"x": [1, 2, 3]})
print(df.select(pl.col("x").sum()))`,
   warn:'API 与 Pandas 不同，迁移时别逐行照搬；大表优先用 LazyFrame 让查询优化器工作。'},
  {id:'matplotlib', name:'Matplotlib', en:'Visualization', c:'libs', level:2, src:'pypi',
   desc:'Matplotlib 是 Python 绘图的底座，Figure / Axes 两层对象分别控制画布与坐标轴；Seaborn、Pandas 的 plot 都复用它。',
   code:String.raw`import matplotlib.pyplot as plt
fig, ax = plt.subplots()
ax.plot([1, 2, 3], [1, 4, 9])
ax.set(xlabel="x", ylabel="y")
plt.show()`,
   warn:'无界面环境用 Agg 后端；中文标签要显式设置字体，否则可能显示方块。'},
  {id:'requests', name:'Requests', en:'HTTP for Humans', c:'libs', level:1, src:'pypi',
   desc:'Requests 用同步阻塞方式发 HTTP 请求，API 直观；响应对象提供 status_code、json()、text，适合脚本与轻量服务。',
   code:String.raw`import requests
r = requests.get("https://api.github.com", timeout=5)
r.raise_for_status()
print(r.json()["current_user_url"])`,
   warn:'一定设置 timeout 并检查 raise_for_status；不要在高并发 async 代码里直接阻塞调用。'},
  {id:'httpx', name:'HTTPX', en:'Async HTTP', c:'libs', level:2, src:'pypi',
   desc:'HTTPX 提供同步与异步两套客户端，API 兼容 Requests 的直觉；支持 HTTP/2、连接池与 async with。',
   code:String.raw`import httpx
with httpx.Client(timeout=5) as client:
    r = client.get("https://example.com")
print(r.status_code)`,
   warn:'异步场景用 AsyncClient + async with；不要把同一个 Client 跨事件循环复用。'},
  {id:'fastapi', name:'FastAPI', en:'Modern Web API', c:'libs', level:2, src:'pypi',
   desc:'FastAPI 基于类型注解生成参数校验与 OpenAPI 文档，原生支持 async；适合快速构建有类型的 HTTP API。',
   code:String.raw`from fastapi import FastAPI
app = FastAPI()

@app.get("/items/{item_id}")
def read_item(item_id: int):
    return {"item_id": item_id}`,
   warn:'路径参数类型来自注解；async def 里不要写阻塞 IO，启动用 uvicorn。'},
  {id:'django', name:'Django', en:'Batteries Included', c:'libs', level:2, src:'pypi',
   desc:'Django 是“电池全包”的全栈框架：ORM、Admin、认证、模板与迁移一体化，适合内容型与业务系统。',
   code:String.raw`# django-admin startproject mysite
from django.http import JsonResponse

def health(request):
    return JsonResponse({"ok": True})`,
   warn:'框架约定多、启动成本高；小型 API 可先评估 FastAPI/Flask，别为简单需求背整套 ORM。'},
  {id:'sqlalchemy', name:'SQLAlchemy', en:'SQL Toolkit & ORM', c:'libs', level:3, src:'pypi',
   desc:'SQLAlchemy 的 Core 提供 SQL 表达式，ORM 把表映射成类；Session 管理事务与身份映射，适合复杂领域模型。',
   code:String.raw`from sqlalchemy import create_engine, text
engine = create_engine("sqlite:///demo.db")
with engine.connect() as conn:
    print(conn.execute(text("select 1")).scalar())`,
   warn:'不要拼接 SQL 字符串；用参数绑定。Session 要及时关闭，异步场景选 async engine。'},
  {id:'pydantic', name:'Pydantic', en:'Data Validation', c:'libs', level:2, src:'pypi',
   desc:'Pydantic 用类型注解做运行时校验与序列化，BaseModel 定义数据形状，Field 加约束；FastAPI 的请求模型就是它。',
   code:String.raw`from pydantic import BaseModel, Field

class User(BaseModel):
    name: str
    age: int = Field(ge=0)

print(User(name="Ada", age=36).model_dump())`,
   warn:'v1 与 v2 API 不同（dict() vs model_dump()）；校验失败要捕获 ValidationError。'},
  {id:'rich', name:'Rich', en:'Terminal UI', c:'libs', level:1, src:'pypi',
   desc:'Rich 把表格、进度条、语法高亮、Markdown 和日志渲染到终端；调试脚本与 CLI 的输出可以更易读。',
   code:String.raw`from rich.console import Console
from rich.table import Table

table = Table(title="Scores")
table.add_column("name"); table.add_column("score")
table.add_row("Ada", "92")
Console().print(table)`,
   warn:'终端样式不适合机器解析；生产日志仍用 logging，Rich 只负责人类可读的呈现。'},
  {id:'sklearn', name:'scikit-learn', en:'Machine Learning', c:'libs', level:3, src:'pypi',
   desc:'scikit-learn 提供统一的 fit / predict / transform 接口，覆盖分类、回归、聚类与预处理；是传统机器学习的标准工具箱。',
   code:String.raw`from sklearn.linear_model import LinearRegression
X = [[1], [2], [3]]
y = [2, 4, 6]
model = LinearRegression().fit(X, y)
print(model.predict([[4]]))`,
   warn:'先划分训练/测试集，预处理只能在训练集上 fit；别用测试集调参。'},
  ...EXTRA_NODES
];

/* 关联：[a, b, 'pre'] 表示 a 的前置是 b；'next' 表示 a 的延伸是 b；'rel' 表示并列相关 */
const EDGES = [
  ['types','var','pre'],['operators','types','pre'],['str','types','pre'],
  ['control','operators','pre'],['loop','control','pre'],['comp','loop','pre'],
  ['comp','str','rel'],['unpack','args','rel'],['unpack','list','rel'],
  ['var','list','rel'],['var','scope','rel'],['var','copy','rel'],

  ['tuple','list','rel'],['dict','types','pre'],['set','dict','rel'],
  ['slice','list','rel'],['slice','str','rel'],['sort','list','pre'],
  ['sort','fp','rel'],['copy','list','pre'],['slice','copy','rel'],
  ['tuple','unpack','rel'],['list','collections','rel'],['dict','json','rel'],

  ['args','def','pre'],['scope','def','pre'],['fp','def','pre'],
  ['deco','fp','pre'],['deco','scope','pre'],['iter','list','pre'],
  ['gen','iter','pre'],['recur','def','pre'],['recur','cache','rel'],
  ['gen','async','rel'],['comp','gen','rel'],

  ['inherit','class','pre'],['dunder','class','pre'],['prop','class','pre'],
  ['dataclass','class','pre'],['clsmethod','class','pre'],['prop','dunder','rel'],
  ['dataclass','dunder','rel'],['meta','class','pre'],['meta','inherit','rel'],
  ['desc','prop','pre'],['dataclass','typing','rel'],

  ['exc','class','pre'],['try','exc','pre'],['with','try','pre'],
  ['file','with','pre'],['pathlib','file','rel'],['try','log','rel'],
  ['exc','with','rel'],['file','json','rel'],['with','gen','rel'],
  ['file','enc','pre'],

  ['collections','dict','rel'],['collections','itertools','rel'],
  ['itertools','gen','pre'],['datetime','json','rel'],
  ['re','str','pre'],['re','log','rel'],['ossys','venv','rel'],
  ['arg','ossys','rel'],['datetime','log','rel'],['arg','pkg','rel'],

  ['desc','dyn','rel'],['dyn','class','pre'],['mem','copy','rel'],
  ['mem','cache','rel'],['mem','gil','rel'],['enc','str','pre'],['enc','json','pre'],

  ['gil','thread','pre'],['thread','proc','rel'],['proc','async','rel'],
  ['cache','prof','rel'],['prof','gil','rel'],['thread','cache','rel'],
  ['async','thread','rel'],['async','file','rel'],

  ['venv','pkg','pre'],['pkg','pytest','pre'],['pytest','typing','rel'],
  ['pep8','typing','rel'],['log','pytest','rel'],['log','prof','rel'],
  ['pytest','exc','rel'],['typing','types','pre'],
  ['typing','args','rel'],['pkg','json','rel'],['pep8','var','rel'],
  ['meta','dataclass','rel'],

  /* Python 库星系：与核心概念、库与库之间的桥接 */
  ['numpy','list','rel'],['numpy','comp','rel'],
  ['pandas','dict','rel'],['pandas','numpy','pre'],['polars','pandas','rel'],
  ['matplotlib','numpy','pre'],['matplotlib','pandas','rel'],
  ['requests','json','rel'],['requests','try','rel'],
  ['httpx','requests','rel'],['httpx','async','rel'],
  ['fastapi','typing','rel'],['fastapi','async','rel'],['fastapi','httpx','rel'],['fastapi','pydantic','rel'],
  ['django','pkg','rel'],['django','fastapi','rel'],['django','sqlalchemy','rel'],
  ['sqlalchemy','with','rel'],['sqlalchemy','class','rel'],
  ['pydantic','typing','pre'],['pydantic','dataclass','rel'],
  ['rich','log','rel'],
  ['sklearn','numpy','pre'],['sklearn','pandas','rel'],['sklearn','matplotlib','rel'],
  ['pkg','fastapi','rel'],
  ...EXTRA_EDGES
];

const PATHS = EXTRA_PATHS;

/* ============================================================
   1.5 本地知识库：解析 / 持久化 / 合并
   ============================================================ */
const KB_KEY = 'python-atlas-kb-v1';
const KB_MAX_BYTES = 2 * 1024 * 1024;
const KB_MAX_NODES = 60;
const KB_CLUSTER = {
  id:'kb', name:'我的知识库', en:'MY KNOWLEDGE BASE', color:'#fbbf24',
  hint:'你上传的本地资料，只保存在这台设备', custom:true
};
let kbDocs = [];
let kbEdgeDefs = [];
let kbSeq = 0;

function makeKbId() {
  kbSeq += 1;
  return 'kb-' + Date.now().toString(36) + '-' + kbSeq.toString(36);
}

function stripExt(name) {
  return String(name || '').replace(/\.(md|markdown|txt|json)$/i, '');
}

function parseLevelValue(v) {
  if (typeof v === 'number' && v >= 1 && v <= 3) return Math.round(v);
  const s = String(v == null ? '' : v).toLowerCase();
  if (/入门|基础|初学|beginner|easy/.test(s)) return 1;
  if (/深入|高级|底层|advanced|hard/.test(s)) return 3;
  return 2;
}

function cleanInline(s) {
  return String(s == null ? '' : s)
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_~`#>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripMarkdown(s) {
  return String(s == null ? '' : s)
    .replace(/```[\s\S]*?```/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '· ')
    .replace(/^\s*\d+[.)]\s+/gm, '· ')
    .replace(/[*~`>]/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function extractWarn(s) {
  const m = String(s || '').match(/(?:^|\n)\s*(?:>)?\s*(?:注意|易错点?|警告|warning|pitfall)\s*[：:]\s*([^\n]+)/i);
  return m ? cleanInline(m[1]).slice(0, 280) : '';
}

function extractCodeBlocks(s) {
  const blocks = [];
  const re = /```([\w+#.-]*)\n([\s\S]*?)```/g;
  let m;
  while ((m = re.exec(String(s || '')))) blocks.push(m[2].trim());
  return blocks.join('\n\n').slice(0, 3200);
}

function splitMarkdownSections(text) {
  const lines = String(text || '').split('\n');
  const out = [];
  let cur = {title:'', body:[]};
  let fence = false;
  for (const line of lines) {
    if (/^\s*```/.test(line)) fence = !fence;
    const m = !fence && line.match(/^(#{1,4})\s+(.+?)\s*#*\s*$/);
    if (m) {
      if (cur.title || cur.body.join('\n').trim()) out.push(cur);
      cur = {title:cleanInline(m[2]).slice(0, 60), body:[]};
    } else {
      cur.body.push(line);
    }
  }
  if (cur.title || cur.body.join('\n').trim()) out.push(cur);
  return out;
}

function normalizeKbEdgeType(t) {
  if (t === 'pre' || t === 'next' || t === 'rel') return t;
  const s = String(t || '').toLowerCase();
  if (/pre|前置|依赖/.test(s)) return 'pre';
  if (/next|延伸|后续/.test(s)) return 'next';
  return 'rel';
}

function normalizeKbNode(raw) {
  const name = cleanInline(raw && (raw.name || raw.title) || '未命名知识点').slice(0, 60) || '未命名知识点';
  return {
    id: raw && raw.id ? String(raw.id) : makeKbId(),
    name,
    en: String(raw && raw.en || 'IMPORTED NOTE').slice(0, 80),
    c: 'kb',
    level: parseLevelValue(raw && raw.level),
    desc: String(raw && (raw.desc || raw.content) || name).slice(0, 1600),
    code: String(raw && raw.code || '').slice(0, 3200),
    warn: String(raw && (raw.warn || raw.pitfall) || '').slice(0, 300),
    origin: String(raw && raw.origin || '本地资料').slice(0, 80),
    imported: true
  };
}

function parseJsonKnowledge(name, text) {
  const obj = JSON.parse(text.replace(/^\uFEFF/, ''));
  let arr = [];
  let edgeDefs = [];
  let title = cleanInline(stripExt(name)) || '我的知识库';
  if (Array.isArray(obj)) {
    arr = obj;
  } else if (obj && Array.isArray(obj.nodes)) {
    arr = obj.nodes;
    edgeDefs = Array.isArray(obj.edges) ? obj.edges : [];
    if (obj.title) title = cleanInline(obj.title).slice(0, 80);
  } else if (obj && (obj.name || obj.title) && (obj.desc || obj.content || obj.description || obj.text)) {
    arr = [obj];
  } else {
    throw new Error('JSON 需要 nodes 数组，或至少包含 name + desc');
  }
  arr = arr.slice(0, KB_MAX_NODES);
  const nodes = [];
  const refMap = new Map();
  arr.forEach((raw, i) => {
    if (!raw || typeof raw !== 'object') return;
    const name = cleanInline(raw.name || raw.title || ('知识点 ' + (i + 1))).slice(0, 60) || ('知识点 ' + (i + 1));
    const desc = String(raw.desc || raw.description || raw.content || raw.text || '').slice(0, 1200);
    const node = {
      name,
      en: String(raw.en || raw.english || 'IMPORTED NOTE').slice(0, 80),
      level: parseLevelValue(raw.level),
      desc: desc || name,
      code: String(raw.code || raw.example || '').slice(0, 3200),
      warn: String(raw.warn || raw.pitfall || '').slice(0, 300)
    };
    nodes.push(node);
    if (raw.id != null) refMap.set(String(raw.id), nodes.length - 1);
    refMap.set(name, nodes.length - 1);
  });
  if (!nodes.length) throw new Error('JSON 里没有可用的知识点');
  const edges = [];
  const resolve = ref => {
    if (ref == null) return -1;
    const key = String(ref);
    if (refMap.has(key)) return refMap.get(key);
    const n = Number(ref);
    return Number.isInteger(n) && n >= 0 && n < nodes.length ? n : -1;
  };
  edgeDefs.forEach(e => {
    if (!e) return;
    const source = Array.isArray(e) ? e[0] : (e.source != null ? e.source : e.from);
    const target = Array.isArray(e) ? e[1] : (e.target != null ? e.target : e.to);
    const type = Array.isArray(e) ? e[2] : e.type;
    const ia = resolve(source), ib = resolve(target);
    if (ia >= 0 && ib >= 0 && ia !== ib) edges.push([ia, ib, normalizeKbEdgeType(type)]);
  });
  if (!edges.length) {
    for (let i = 1; i < nodes.length; i++) edges.push([i - 1, i, 'next']);
  }
  return {title, at:Date.now(), nodes, edges};
}

function parseTextKnowledge(name, text) {
  let src = String(text || '').replace(/\r\n?/g, '\n').replace(/^---\n[\s\S]*?\n---\n/, '').trim();
  if (!src) throw new Error('文件是空的');
  let sections = splitMarkdownSections(src).filter(s => s.title || s.body.join('').trim());
  if (sections.length > 1) sections = sections.filter(s => s.body.join('').trim());
  let blocks = sections.slice(0, KB_MAX_NODES);

  /* 只有一个大章节时，按空行切成可读的笔记片段 */
  if (blocks.length === 1) {
    const only = blocks[0];
    const bodyText = only.body.join('\n').trim();
    const paras = bodyText.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
    if (paras.length >= 2 && bodyText.length > 520) {
      const grouped = [];
      let buf = [], len = 0;
      paras.forEach(p => {
        buf.push(p); len += p.length;
        if (len >= 360) { grouped.push(buf.join('\n\n')); buf = []; len = 0; }
      });
      if (buf.length) grouped.push(buf.join('\n\n'));
      blocks = grouped.slice(0, KB_MAX_NODES).map((body, i) => ({
        title: i === 0 ? only.title : '',
        body: [body]
      }));
    }
  }

  /* 纯文本：按段落聚合成 300–500 字的片段 */
  if (!blocks.length) {
    const paras = src.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
    const grouped = [];
    let buf = [], len = 0;
    paras.forEach(p => {
      buf.push(p); len += p.length;
      if (len >= 380) { grouped.push(buf.join('\n\n')); buf = []; len = 0; }
    });
    if (buf.length) grouped.push(buf.join('\n\n'));
    blocks = grouped.slice(0, KB_MAX_NODES).map(body => ({title:'', body:[body]}));
  }
  if (!blocks.length) throw new Error('没有解析出文字');

  const nodes = [];
  const seen = new Map();
  blocks.forEach((sec, idx) => {
    const body = sec.body.join('\n').trim();
    const code = extractCodeBlocks(body);
    const warnText = extractWarn(body);
    const cleanedBody = body.replace(/(?:^|\n)\s*(?:>)?\s*(?:注意|易错点?|警告|warning|pitfall)\s*[：:][^\n]*/gi, '\n');
    let content = stripMarkdown(cleanedBody);
    if (!content) content = sec.title;
    let nm = sec.title || cleanInline(content.split('\n')[0]).slice(0, 28) || ('笔记片段 ' + (idx + 1));
    nm = cleanInline(nm).slice(0, 60);
    const key = nm.toLowerCase();
    const dup = (seen.get(key) || 0) + 1;
    seen.set(key, dup);
    if (dup > 1) nm = nm + ' · ' + dup;
    const level = parseLevelValue(nm + ' ' + content.slice(0, 180));
    nodes.push({
      name: nm,
      en: 'IMPORTED NOTE',
      level,
      desc: (content || nm).slice(0, 1200),
      code,
      warn: warnText
    });
  });
  const edges = [];
  for (let i = 1; i < nodes.length; i++) edges.push([i - 1, i, 'next']);
  return {
    title: cleanInline(stripExt(name)).slice(0, 80) || '我的知识库',
    at: Date.now(),
    nodes,
    edges
  };
}

function parseKnowledge(name, text) {
  const raw = String(text || '');
  if (/\.json$/i.test(name) || /^\s*[\[{]/.test(raw)) {
    try {
      return parseJsonKnowledge(name, raw);
    } catch (err) {
      if (/\.json$/i.test(name)) throw err;
    }
  }
  return parseTextKnowledge(name, raw);
}

function bestBaseMatch(node) {
  const hay = (node.name + ' ' + (node.en || '') + ' ' + (node.desc || '').slice(0, 360)).toLowerCase();
  let best = null, bestScore = 0;
  NODES.forEach(base => {
    if (base.imported) return;
    let score = 0;
    [base.name, base.en].forEach(term => {
      if (!term) return;
      const t = String(term).toLowerCase();
      if (t.length >= 2 && hay.includes(t)) score += t.length >= 4 ? 3 : 2;
      const cjk = String(term).match(/[\u4e00-\u9fa5]{2,}/g) || [];
      cjk.forEach(chunk => {
        for (let i = 0; i < chunk.length - 1; i++) {
          if (hay.includes(chunk.slice(i, i + 2))) score += 0.45;
        }
      });
    });
    if (score > bestScore) { bestScore = score; best = base; }
  });
  return bestScore >= 2.5 ? best : null;
}

function loadKBStore() {
  try {
    const raw = localStorage.getItem(KB_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    const docs = Array.isArray(data && data.docs) ? data.docs : [];
    kbDocs = docs.map(doc => {
      const nodes = (Array.isArray(doc.nodes) ? doc.nodes : [])
        .filter(n => n && (n.name || n.title))
        .map(normalizeKbNode);
      return {
        title: String(doc.title || '未命名资料').slice(0, 80),
        at: Number(doc.at) || Date.now(),
        nodes,
        edges: (Array.isArray(doc.edges) ? doc.edges : [])
          .filter(e => Array.isArray(e) && e.length >= 2)
      };
    }).filter(doc => doc.nodes.length);
    if (!kbDocs.length) return;
    if (!CLUSTERS.some(c => c.id === 'kb')) CLUSTERS.push(KB_CLUSTER);
    const seen = new Set();
    kbDocs.forEach(doc => doc.nodes.forEach(n => {
      if (seen.has(n.id)) n.id = makeKbId();
      seen.add(n.id);
      NODES.push(n);
    }));
    kbEdgeDefs = kbDocs.flatMap(doc => doc.edges);
  } catch (err) {
    kbDocs = [];
    kbEdgeDefs = [];
  }
}

function serializeKB() {
  return {
    version: 1,
    docs: kbDocs.map(doc => ({
      title: doc.title,
      at: doc.at,
      nodes: doc.nodes.map(n => ({
        id:n.id, name:n.name, en:n.en, level:n.level,
        desc:n.desc, code:n.code, warn:n.warn, origin:n.origin
      })),
      edges: doc.edges
    }))
  };
}

function saveKBStore() {
  try {
    localStorage.setItem(KB_KEY, JSON.stringify(serializeKB()));
    return true;
  } catch (err) {
    return false;
  }
}

function consumeKBDocs(docs) {
  const createdDocs = [];
  let count = 0;
  docs.forEach(doc => {
    const created = doc.nodes.map(raw => normalizeKbNode({
      ...raw,
      id: makeKbId(),
      origin: doc.title
    }));
    const edges = [];
    (doc.edges || []).forEach(e => {
      const ia = Number(e[0]), ib = Number(e[1]);
      if (Number.isInteger(ia) && Number.isInteger(ib) && created[ia] && created[ib] && ia !== ib) {
        edges.push([created[ia].id, created[ib].id, normalizeKbEdgeType(e[2])]);
      }
    });
    /* 用关键词把新笔记接到原有星系，最多 4 条桥接线 */
    let bridges = 0;
    for (let i = 0; i < created.length && bridges < 4; i += 2) {
      const match = bestBaseMatch(created[i]);
      if (match) {
        edges.push([created[i].id, match.id, 'rel']);
        bridges++;
      }
    }
    createdDocs.push({title:doc.title, at:Date.now(), nodes:created, edges});
    count += created.length;
  });
  kbDocs.push(...createdDocs);
  applyKBDocsToGraph();
  saveKBStore();
  return count;
}

function applyKBDocsToGraph() {
  for (let i = NODES.length - 1; i >= 0; i--) {
    if (NODES[i].imported) NODES.splice(i, 1);
  }
  const hasKB = kbDocs.some(doc => doc.nodes.length);
  const at = CLUSTERS.findIndex(c => c.id === 'kb');
  if (hasKB && at < 0) CLUSTERS.push(KB_CLUSTER);
  if (!hasKB && at >= 0) CLUSTERS.splice(at, 1);
  kbDocs.forEach(doc => doc.nodes.forEach(n => {
    n.c = 'kb';
    n.imported = true;
    NODES.push(n);
  }));
  kbEdgeDefs = kbDocs.flatMap(doc => doc.edges);
  rebuildClusterIndex();
  rebuildGraphIndex();
  buildSprites();
  if (state.selected && !nodeById[state.selected]) clearSelection();
  if (state.cluster && !clusterById[state.cluster]) state.cluster = null;
  rebuildLayouts(state.mode);
  renderSidebar();
  renderStats();
  renderDialogs();
  document.getElementById('crumbCluster').textContent =
    state.cluster && clusterById[state.cluster] ? clusterById[state.cluster].name : '全部知识簇';
  const badge = document.getElementById('kbBadge');
  if (badge) badge.textContent = NODES.filter(n => n.imported).length;
  needsRender = true;
}

loadKBStore();

/* ============================================================
   2. 派生数据
   ============================================================ */
const clusterById = {};
const nodeById = {};
const edgeList = [];
const edgeSeen = new Set();
const BASE_EDGE_DEFS = EDGES.map(e => e.slice());
const KIND_LABEL = {pre:'前置', next:'延伸', rel:'相关'};
const KIND_ORDER = {pre:0, next:1, rel:2};
const LEVEL_LABEL = {1:'入门', 2:'进阶', 3:'深入'};
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pad2 = n => String(n).padStart(2, '0');

/* 学习进度与标签优先级：只保存节点 id，数据版本变化时自动丢弃失效项 */
const PROGRESS_KEY = 'python-atlas-progress-v1';
let learned = new Set();
let TOP_LIB_LABELS = new Set();
function refreshLabelPriority() {
  TOP_LIB_LABELS = new Set(
    NODES.filter(n => n.c === 'libs').sort((a, b) => b.degree - a.degree).slice(0, 10).map(n => n.id)
  );
}
function loadLearned() {
  try {
    const raw = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '[]');
    learned = new Set(Array.isArray(raw) ? raw.filter(id => nodeById[id]) : []);
  } catch { learned = new Set(); }
}
function saveLearned() {
  try { localStorage.setItem(PROGRESS_KEY, JSON.stringify([...learned])); } catch {}
}
function learnedText() { return `${learned.size} / ${NODES.length}`; }

function rebuildClusterIndex() {
  Object.keys(clusterById).forEach(k => delete clusterById[k]);
  CLUSTERS.forEach((c, i) => { c.index = i; clusterById[c.id] = c; });
}

function rebuildGraphIndex() {
  Object.keys(nodeById).forEach(k => delete nodeById[k]);
  NODES.forEach(n => { nodeById[n.id] = n; n.degree = 0; n.adj = []; });
  edgeList.length = 0;
  edgeSeen.clear();
  const defs = BASE_EDGE_DEFS.concat(kbEdgeDefs);
  defs.forEach(([a, b, t], i) => {
    if (!nodeById[a] || !nodeById[b] || a === b) return;
    const key = [a, b].sort().join('|');
    if (edgeSeen.has(key)) return;
    edgeSeen.add(key);
    edgeList.push({a, b, t: t || 'rel', seed: (i * 0.6180339887) % 1, k: i});
  });
  edgeList.forEach(e => {
    const A = nodeById[e.a], B = nodeById[e.b];
    A.degree++; B.degree++;
    if (e.t === 'pre') { A.adj.push({id:e.b, kind:'pre'}); B.adj.push({id:e.a, kind:'next'}); }
    else if (e.t === 'next') { A.adj.push({id:e.b, kind:'next'}); B.adj.push({id:e.a, kind:'pre'}); }
    else { A.adj.push({id:e.b, kind:'rel'}); B.adj.push({id:e.a, kind:'rel'}); }
  });
  refreshLabelPriority();
}

rebuildClusterIndex();
rebuildGraphIndex();
loadLearned();

function hexA(hex, a) {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${a})`;
}

/* ============================================================
   3. 三维布局
   ============================================================ */
const CENTERS = {
  syntax:      [ 0.12,  0.95,  0.28],
  data:        [ 0.92,  0.42,  0.32],
  func:        [ 0.62, -0.18,  0.78],
  oop:         [-0.52,  0.50,  0.75],
  error:       [-0.95,  0.05,  0.30],
  stdlib:      [-0.45, -0.62,  0.65],
  internals:   [-0.15, -0.90,  0.15],
  concurrency: [ 0.55, -0.62, -0.55],
  engineering: [-0.15,  0.28, -0.95],
  typesys:     [ 0.78,  0.62, -0.48],
  quality:     [-0.82,  0.62, -0.56],
  libs:        [ 1.44, -0.55,  0.10],
  kb:          [ 1.00,  0.62, -0.18]
};

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a += 0x6D2B79F5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function unit(v) { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0]/l, v[1]/l, v[2]/l]; }
function cross(a, b) { return [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]]; }

const NARROW_VIEW = window.innerWidth <= 880;
const SATELLITE_CENTERS = {
  galaxy: NARROW_VIEW ? [0.58, -0.34, 0.10] : [1.44, -0.55, 0.10],
  sphere: NARROW_VIEW ? [0.90, -0.18, 0.08] : [1.62, 0.30, 0.12],
  layers: NARROW_VIEW ? [0.88, -0.40, 0.08] : [1.62, -0.36, 0.12]
};
const LIB_CENTER = SATELLITE_CENTERS.galaxy;
function satelliteCenter(mode) { return SATELLITE_CENTERS[mode] || SATELLITE_CENTERS.galaxy; }
function libraryZoom(mode) {
  const narrow = window.innerWidth <= 880;
  return mode === 'galaxy' ? (narrow ? 1.82 : 1.62) : (narrow ? 2.04 : 1.82);
}
function satelliteRadius(mode) {
  if (NARROW_VIEW) return mode === 'galaxy' ? 0.29 : 0.18;
  return mode === 'galaxy' ? 0.44 : 0.36;
}

function buildGalaxy() {
  const pos = {};
  CLUSTERS.forEach((cl, ci) => {
    const members = NODES.filter(n => n.c === cl.id);
    if (!members.length) return;

    /* 库星系：独立于主星云的多臂小星系，节点变多时自动从双臂扩为三臂 */
    if (cl.satellite) {
      const rnd = mulberry32(0xA11CE + ci * 7919);
      const armCount = members.length > 18 ? 3 : 2;
      members.forEach((n, i) => {
        const t = (i + 0.5) / members.length;
        const arm = i % armCount;
        const angle = arm * (Math.PI * 2 / armCount) + t * Math.PI * 1.62 + (rnd() - 0.5) * 0.24;
        const radius = (NARROW_VIEW ? 0.08 : 0.10) + (NARROW_VIEW ? 0.27 : 0.44) * Math.sqrt(t) + (rnd() - 0.5) * 0.035;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius * (NARROW_VIEW ? 0.62 : 0.72);
        const z = Math.sin(angle * 0.72) * radius * 0.24 + (rnd() - 0.5) * 0.03;
        pos[n.id] = {x:LIB_CENTER[0] + x, y:LIB_CENTER[1] + y, z:LIB_CENTER[2] + z};
      });
      return;
    }

    const dir = unit(CENTERS[cl.id] || [0, 1, 0]);
    const center = dir.map(v => v * 0.76);
    const up = Math.abs(dir[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    const u = unit(cross(up, dir));
    const v = cross(dir, u);
    const rnd = mulberry32(0x9E3779B9 + ci * 7919);
    const placed = [];
    members.forEach(n => {
      let best = center.slice(), bestScore = -1;
      for (let attempt = 0; attempt < 70; attempt++) {
        const p = [rnd()*2-1, rnd()*2-1, rnd()*2-1];
        const len = Math.hypot(p[0], p[1], p[2]);
        if (len > 1) continue;
        const spread = (cl.custom ? 0.46 : 0.285) * Math.cbrt(rnd() * 0.75 + 0.25);
        const pt = [
          center[0] + (u[0]*p[0] + v[0]*p[1] + dir[0]*p[2]*0.8) * spread,
          center[1] + (u[1]*p[0] + v[1]*p[1] + dir[1]*p[2]*0.8) * spread,
          center[2] + (u[2]*p[0] + v[2]*p[1] + dir[2]*p[2]*0.8) * spread
        ];
        let minD = 99;
        placed.forEach(q => { minD = Math.min(minD, Math.hypot(pt[0]-q[0], pt[1]-q[1], pt[2]-q[2])); });
        const score = Math.min(minD, 0.34);
        if (score > bestScore) { bestScore = score; best = pt; }
        if (minD > 0.155) break;
      }
      placed.push(best);
      pos[n.id] = {x:best[0], y:best[1], z:best[2]};
    });
  });
  return pos;
}

function buildSphere() {
  const pos = {};
  const main = NODES.filter(n => n.c !== 'libs');
  const sorted = main.slice().sort((a, b) => (clusterById[a.c].index - clusterById[b.c].index) || (a.name > b.name ? 1 : -1));
  const n = sorted.length;
  const ga = Math.PI * (3 - Math.sqrt(5));
  const ms = NARROW_VIEW ? 0.60 : 1;
  const sx = NARROW_VIEW ? -0.18 : 0;
  sorted.forEach((node, i) => {
    const y = 1 - 2 * (i + 0.5) / n;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const th = ga * i;
    pos[node.id] = {x:sx + Math.cos(th) * r * ms, y:y * ms, z:Math.sin(th) * r * ms};
  });

  /* 库星系：独立的小球，悬在主球右上方 */
  const libs = NODES.filter(n => n.c === 'libs');
  const sc = satelliteCenter('sphere');
  const R = satelliteRadius('sphere');
  libs.forEach((node, i) => {
    const y = 1 - 2 * (i + 0.5) / libs.length;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const th = ga * i + 0.6;
    pos[node.id] = {x:sc[0] + Math.cos(th) * r * R, y:sc[1] + y * R, z:sc[2] + Math.sin(th) * r * R};
  });
  return pos;
}

function buildLayers() {
  const pos = {};
  const levels = [1, 2, 3];
  const yFor = {1:0.58, 2:0, 3:-0.58};
  levels.forEach(level => {
    const members = NODES.filter(n => n.c !== 'libs' && n.level === level)
      .sort((a, b) => clusterById[a.c].index - clusterById[b.c].index);
    const total = members.length;
    const ms = NARROW_VIEW ? 0.68 : 1;
    const sx = NARROW_VIEW ? -0.18 : 0;
    members.forEach((node, i) => {
      const angle = (i / total) * Math.PI * 2 + level * 0.35;
      const r = ((level === 2 ? 0.98 : 1.04) + (i % 2 ? 0.035 : -0.02)) * ms;
      pos[node.id] = {x:sx + Math.cos(angle) * r, y:yFor[level] + ((i % 3) - 1) * 0.02, z:Math.sin(angle) * r};
    });
  });

  /* 库星系：右下方一套独立的小三层环 */
  const sc = satelliteCenter('layers');
  const libs = NODES.filter(n => n.c === 'libs');
  levels.forEach(level => {
    const members = libs.filter(n => n.level === level);
    const total = members.length;
    const baseR = NARROW_VIEW ? 0.16 : 0.30;
    const rad = baseR * (level === 2 ? 1 : 0.88);
    const dy = (level === 1 ? 0.14 : level === 2 ? 0 : -0.14) * (NARROW_VIEW ? 0.7 : 1);
    members.forEach((node, i) => {
      const angle = (i / total) * Math.PI * 2 + level * 0.7;
      pos[node.id] = {
        x:sc[0] + Math.cos(angle) * rad,
        y:sc[1] + dy + ((i % 2) - 0.5) * 0.012,
        z:sc[2] + Math.sin(angle) * rad * 0.8
      };
    });
  });
  return pos;
}

const LAYOUTS = {galaxy:buildGalaxy(), sphere:buildSphere(), layers:buildLayers()};
NODES.forEach(n => {
  const p = LAYOUTS.galaxy[n.id];
  if (!p) return;
  n.p = {x:p.x, y:p.y, z:p.z};
  n.tx = p.x; n.ty = p.y; n.tz = p.z;
  n._w = 0;
});

function rebuildLayouts(mode) {
  LAYOUTS.galaxy = buildGalaxy();
  LAYOUTS.sphere = buildSphere();
  LAYOUTS.layers = buildLayers();
  CLUSTERS.forEach(c => { c._centroid = null; });
  NODES.forEach(n => {
    const p = LAYOUTS[mode] && LAYOUTS[mode][n.id] ? LAYOUTS[mode][n.id] : LAYOUTS.galaxy[n.id];
    if (!p) return;
    if (!n.p) n.p = {x:0.9, y:0.56, z:-0.12};
    n.tx = p.x; n.ty = p.y; n.tz = p.z;
    n._w = 0;
  });
}

/* ============================================================
   4. 星图渲染
   ============================================================ */
const canvas = document.getElementById('graph');
const ctx = canvas.getContext('2d', {alpha:true, desynchronized:true}) || canvas.getContext('2d');
const stage = document.getElementById('stage');
const detail = document.getElementById('detail');
const searchInput = document.getElementById('searchInput');
const searchPop = document.getElementById('searchPop');

let W = 1, H = 1, DPR = 1;
let stars = [], twinkles = [], starCanvas = null;
let sprites = {}, whiteSprite = null;
let needsRender = true;

const state = {
  yaw:-0.55, pitch:-0.22,
  targetYaw:-0.55, targetPitch:-0.22,
  camX:0, camY:0, camZ:0,
  targetCamX:0, targetCamY:0, targetCamZ:0,
  zoomCur:0.82, zoomTarget:1,
  auto:true, flow:true, labels:true,
  mode:'galaxy',
  selected:null, hovered:null, cluster:null,
  focusing:false, pauseUntil:0,
  spinYaw:0, spinPitch:0
};

/* 可分享状态：节点 / 视图 / 知识簇写入 hash。
   使用 replaceState，不污染用户的浏览器历史；复制地址即可还原现场。 */
let urlSyncPaused = false;

function buildShareUrl() {
  const params = new URLSearchParams();
  if (state.selected) params.set('n', state.selected);
  if (state.mode && state.mode !== 'galaxy') params.set('v', state.mode);
  if (state.cluster) params.set('c', state.cluster);
  const hash = params.toString();
  const url = new URL(location.href);
  url.hash = hash;
  return url.toString();
}

function syncUrl() {
  if (urlSyncPaused || location.protocol === 'file:') return;
  try {
    const next = buildShareUrl();
    if (next !== location.href) history.replaceState(null, '', next);
  } catch (err) {
    /* 静态托管或沙箱环境可能禁用 history，不影响页面本身 */
  }
}

function restoreFromUrl() {
  const raw = location.hash.replace(/^#/, '');
  if (!raw) return;
  const params = new URLSearchParams(raw);
  urlSyncPaused = true;
  try {
    const mode = params.get('v');
    if (mode && LAYOUTS[mode]) setMode(mode);
    const cluster = params.get('c');
    if (cluster && clusterById[cluster]) setCluster(cluster);
    const id = params.get('n');
    if (id && nodeById[id]) {
      const node = nodeById[id];
      if (node.c === 'libs' && state.cluster !== 'libs') setCluster('libs');
      focusNode(node);
    } else if (id) {
      toast('链接中的知识点不存在');
    }
  } finally {
    urlSyncPaused = false;
  }
}

async function shareCurrent() {
  const node = state.selected ? nodeById[state.selected] : null;
  const url = buildShareUrl();
  const title = node ? `Python 知识星图 · ${node.name}` : 'Python 知识星图';
  const touch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  if (touch && navigator.share) {
    try {
      await navigator.share({ title, text: node ? `${node.name} · Python 知识星图` : 'Python 知识星图', url });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    toast('链接已复制，可直接分享');
  } catch (err) {
    toast('复制失败，请从地址栏复制链接');
  }
}

function makeStars() {
  const rnd = mulberry32(20261208);
  const count = clamp(Math.round(W * H / 6200), 90, 260);
  stars = [];
  const pw = Math.max(1, Math.round(W * DPR));
  const ph = Math.max(1, Math.round(H * DPR));
  starCanvas = typeof OffscreenCanvas !== 'undefined'
    ? new OffscreenCanvas(pw, ph)
    : Object.assign(document.createElement('canvas'), {width:pw, height:ph});
  const g = starCanvas.getContext('2d');
  if (!g) return;
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  for (let i = 0; i < count; i++) {
    const big = rnd() > 0.9;
    const s = {
      x: rnd() * W, y: rnd() * H,
      r: big ? 1.15 + rnd() * 0.8 : 0.3 + rnd() * 0.75,
      phase: rnd() * Math.PI * 2,
      speed: 0.25 + rnd() * 0.8,
      alpha: 0.12 + rnd() * 0.32,
      big
    };
    stars.push(s);
    g.globalAlpha = s.alpha;
    g.fillStyle = '#d7e2ff';
    g.beginPath();
    g.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    g.fill();
    if (big) {
      g.globalAlpha = s.alpha * 0.32;
      g.strokeStyle = '#d7e2ff';
      g.lineWidth = 0.5;
      g.beginPath();
      g.moveTo(s.x - s.r * 3.2, s.y); g.lineTo(s.x + s.r * 3.2, s.y);
      g.moveTo(s.x, s.y - s.r * 3.2); g.lineTo(s.x, s.y + s.r * 3.2);
      g.stroke();
    }
  }
  g.globalAlpha = 1;
  twinkles = stars.filter(s => s.big).slice(0, 14);
}

function makeSprite(color) {
  const s = 128;
  const cv = document.createElement('canvas');
  cv.width = cv.height = s;
  const g = cv.getContext('2d');
  const grd = g.createRadialGradient(s/2, s/2, 0, s/2, s/2, s/2);
  grd.addColorStop(0, hexA(color, 0.95));
  grd.addColorStop(0.22, hexA(color, 0.42));
  grd.addColorStop(0.55, hexA(color, 0.1));
  grd.addColorStop(1, hexA(color, 0));
  g.fillStyle = grd;
  g.fillRect(0, 0, s, s);
  return cv;
}

function buildSprites() {
  sprites = {};
  CLUSTERS.forEach(c => { sprites[c.id] = makeSprite(c.color); });
  whiteSprite = makeSprite('#ffffff');
  sprites.__accent = makeSprite('#c5bef4');
}

function resize() {
  const r = stage.getBoundingClientRect();
  W = Math.max(1, r.width);
  H = Math.max(1, r.height);
  const cores = navigator.hardwareConcurrency || 8;
  const memory = navigator.deviceMemory || 8;
  const lowPower = cores <= 4 || memory <= 4;
  const cap = lowPower ? 1.5 : 2;
  DPR = Math.min(cap, Math.max(1, window.devicePixelRatio || 1));
  canvas.width = Math.round(W * DPR);
  canvas.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.imageSmoothingEnabled = true;
  makeStars();
  NODES.forEach(n => { n._w = 0; });
  needsRender = true;
}

/* 三个坐标平面上的参考圆 */
const ORBITS = [];
(function buildOrbits() {
  const configs = [
    {u:[1,0,0], v:[0,1,0], r:1.02},
    {u:[1,0,0], v:[0,0,1], r:1.03},
    {u:[0.7,0.35,0.62], v:[-0.5,0.85,-0.15], r:0.96}
  ];
  configs.forEach(cfg => {
    const u = unit(cfg.u), v = unit(cfg.v), pts = [];
    for (let i = 0; i <= 96; i++) {
      const a = i / 96 * Math.PI * 2;
      pts.push({
        x: (u[0]*Math.cos(a) + v[0]*Math.sin(a)) * cfg.r,
        y: (u[1]*Math.cos(a) + v[1]*Math.sin(a)) * cfg.r,
        z: (u[2]*Math.cos(a) + v[2]*Math.sin(a)) * cfg.r
      });
    }
    ORBITS.push(pts);
  });
})();

function project(p, cy, sy, cp, sp, fov, camDist) {
  const px = p.x - state.camX, py = p.y - state.camY, pz = p.z - state.camZ;
  const x1 = px * cy + pz * sy;
  const z1 = -px * sy + pz * cy;
  const y1 = py * cp - z1 * sp;
  const z2 = py * sp + z1 * cp;
  const f = fov / Math.max(0.35, camDist - z2);
  return {x: W/2 + x1 * f, y: H/2 + y1 * f, z: z2, fRatio: f / (Math.min(W, H) * 0.5)};
}

function drawStars(t) {
  if (starCanvas) ctx.drawImage(starCanvas, 0, 0, W, H);
  if (!twinkles.length) return;
  ctx.globalCompositeOperation = 'lighter';
  twinkles.forEach(s => {
    const a = s.alpha * (0.45 + 0.55 * Math.sin(t * s.speed + s.phase));
    ctx.globalAlpha = Math.max(0.02, a);
    ctx.fillStyle = '#d7e2ff';
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
}

const FONT_CACHE = new Map();
function getFont(size, weight) {
  const key = size + '|' + (weight || 400);
  let font = FONT_CACHE.get(key);
  if (!font) {
    font = `${weight || 400} ${size}px "Manrope", "Noto Sans SC", ui-sans-serif, sans-serif`;
    FONT_CACHE.set(key, font);
  }
  return font;
}

function drawFrame(t) {
  ctx.clearRect(0, 0, W, H);
  const base = Math.min(W, H) * 0.62;
  const fov = base * 2.9;
  const camDist = 4.2 / state.zoomCur;
  const cy = Math.cos(state.yaw), sy = Math.sin(state.yaw);
  const cp = Math.cos(state.pitch), sp = Math.sin(state.pitch);
  const P = p => project(p, cy, sy, cp, sp, fov, camDist);

  drawStars(t);

  /* 参考轨道 */
  ctx.lineWidth = 0.6;
  ctx.strokeStyle = 'rgba(197,190,244,.045)';
  ORBITS.forEach(pts => {
    ctx.beginPath();
    pts.forEach((p, i) => {
      const s = P(p);
      if (i === 0) ctx.moveTo(s.x, s.y); else ctx.lineTo(s.x, s.y);
    });
    ctx.stroke();
  });

  /* 分层模式的三个难度轨道 */
  if (state.mode === 'layers') {
    const levels = [{y:0.58, t:'入门'}, {y:0, t:'进阶'}, {y:-0.58, t:'深入'}];
    ctx.strokeStyle = 'rgba(197,190,244,.07)';
    ctx.lineWidth = 0.7;
    levels.forEach(lv => {
      ctx.beginPath();
      for (let i = 0; i <= 96; i++) {
        const a = i / 96 * Math.PI * 2;
        const s = P({x:Math.cos(a) * 1.08, y:lv.y, z:Math.sin(a) * 1.08});
        if (i === 0) ctx.moveTo(s.x, s.y); else ctx.lineTo(s.x, s.y);
      }
      ctx.stroke();
    });
    ctx.font = getFont(9.5, 400);
    ctx.fillStyle = 'rgba(190,199,222,.36)';
    ctx.textAlign = 'right';
    levels.forEach(lv => {
      const s = P({x:-1.16, y:lv.y, z:0});
      if (s.x > 8 && s.y > 8 && s.y < H - 6) ctx.fillText(lv.t, s.x - 5, s.y + 3);
    });
    ctx.textAlign = 'left';
  }

  /* 星系核心 */
  const core = P({x:0, y:0, z:0});
  const coreSize = base * 0.75;
  ctx.globalAlpha = 0.10;
  ctx.drawImage(sprites.__accent, core.x - coreSize/2, core.y - coreSize/2, coreSize, coreSize);
  ctx.globalAlpha = 1;

  /* 簇光晕 */
  CLUSTERS.forEach(cl => {
    let cx = 0, cyy = 0, cz = 0, count = 0;
    NODES.forEach(n => { if (n.c === cl.id) { cx += n.p.x; cyy += n.p.y; cz += n.p.z; count++; } });
    if (!count) return;
    const centroid = P({x:cx/count, y:cyy/count, z:cz/count});
    const size = base * 0.78 * centroid.fRatio;
    const dim = state.cluster && state.cluster !== cl.id ? 0.25 : 1;
    ctx.globalAlpha = clamp(0.15 * centroid.fRatio, 0.045, 0.18) * dim;
    ctx.drawImage(sprites[cl.id], centroid.x - size/2, centroid.y - size/2, size, size);
    ctx.globalAlpha = 1;
    cl._centroid = centroid;
  });

  /* 库星系：独立形状的虚线轨道与铭牌 */
  const libCl = clusterById.libs;
  if (libCl && libCl._centroid) {
    const c = libCl._centroid;
    const dim = state.cluster && state.cluster !== 'libs' ? 0.22 : 1;
    const rr = Math.min(W, H) * (state.mode === 'galaxy' ? 0.23 : 0.15) * c.fRatio;
    if (c.x > 24 && c.x < W - 24 && c.y > 12 && c.y < H - 12) {
      ctx.save();
      ctx.strokeStyle = `rgba(251,113,133,${(state.mode === 'galaxy' ? 0.13 : 0.26) * dim})`;
      ctx.lineWidth = 0.9;
      ctx.setLineDash([2, 7]);
      if (state.mode === 'layers') {
        /* 三层小环，与库星系的独立分层形状对齐 */
        const sc = satelliteCenter('layers');
        const baseR = NARROW_VIEW ? 0.16 : 0.30;
        [1, 2, 3].forEach(level => {
          const rad = baseR * (level === 2 ? 1 : 0.88);
          const dy = (level === 1 ? 0.14 : level === 2 ? 0 : -0.14) * (NARROW_VIEW ? 0.7 : 1);
          ctx.beginPath();
          for (let i = 0; i <= 64; i++) {
            const a = i / 64 * Math.PI * 2;
            const s = P({x:sc[0] + Math.cos(a) * rad, y:sc[1] + dy, z:sc[2] + Math.sin(a) * rad * 0.8});
            if (i === 0) ctx.moveTo(s.x, s.y); else ctx.lineTo(s.x, s.y);
          }
          ctx.stroke();
        });
      } else {
        ctx.translate(c.x, c.y);
        ctx.rotate(-0.14);
        if (state.mode === 'galaxy') {
          [0.72, 1].forEach(k => {
            ctx.beginPath();
            ctx.ellipse(0, 0, rr * k, rr * 0.52 * k, 0, 0, Math.PI * 2);
            ctx.stroke();
          });
        } else {
          [-0.9, 0.05, 0.95].forEach(a => {
            ctx.save();
            ctx.rotate(a);
            ctx.beginPath();
            ctx.ellipse(0, 0, rr * 0.86, rr * 0.5, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          });
        }
      }
      ctx.restore();
    }
  }

  /* 投影所有节点 */
  NODES.forEach(n => { n._pr = P(n.p); });

  /* 连线 */
  const activeId = state.selected || state.hovered;
  ctx.lineCap = 'round';
  edgeList.forEach(e => {
    e._c = null; e._alpha = 0;
    const A = nodeById[e.a], B = nodeById[e.b];
    const pa = A._pr, pb = B._pr;
    const selectedEndpoint = state.selected && (e.a === state.selected || e.b === state.selected);
    const touchesLibrary = A.c === 'libs' || B.c === 'libs';
    if (touchesLibrary && !selectedEndpoint) return;
    const depth = ((pa.z + pb.z) / 2 + 1.15) / 2.3;
    let alpha = 0.075 + 0.14 * clamp(depth, 0, 1);
    let color = '#c5bef4';
    let width = 0.65;
    const involves = activeId && (e.a === activeId || e.b === activeId);
    if (involves) { alpha = 0.46; color = '#ddd8ff'; width = 1.05; }
    else if (activeId) { alpha *= 0.4; }
    if (state.cluster) {
      const inA = A.c === state.cluster, inB = B.c === state.cluster;
      if (inA && inB) alpha *= 1.55;
      else if (inA || inB) alpha *= 0.5;
      else alpha *= 0.12;
    }
    if (selectedEndpoint) { alpha = Math.max(alpha, 0.64); color = '#fff0f4'; width = 1.25; }
    if (alpha < 0.015) return;
    const dx = pb.x - pa.x, dy = pb.y - pa.y;
    const len = Math.hypot(dx, dy) || 1;
    const curve = (e.k % 2 ? 1 : -1) * Math.min(20, len * 0.07);
    const mx = (pa.x + pb.x) / 2 - dy / len * curve;
    const my = (pa.y + pb.y) / 2 + dx / len * curve;
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(pa.x, pa.y);
    ctx.quadraticCurveTo(mx, my, pb.x, pb.y);
    ctx.stroke();

    e._c = {mx, my};
    e._alpha = alpha;
  });
  ctx.globalAlpha = 1;

  /* 流光 */
  if (state.flow) {
    ctx.globalCompositeOperation = 'lighter';
    edgeList.forEach(e => {
      if (!e._c || !(e._alpha >= 0.035)) return;
      const A = nodeById[e.a], B = nodeById[e.b];
      const pa = A._pr, pb = B._pr, {mx, my} = e._c;
      const tt = (t * 0.075 + e.seed) % 1;
      const it = 1 - tt;
      const x = it*it*pa.x + 2*it*tt*mx + tt*tt*pb.x;
      const y = it*it*pa.y + 2*it*tt*my + tt*tt*pb.y;
      const a = Math.sin(Math.PI * tt) * Math.min(0.6, e._alpha * 1.7);
      ctx.globalAlpha = a;
      ctx.fillStyle = '#ded8ff';
      ctx.beginPath(); ctx.arc(x, y, 1.15, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  /* 簇名：作为星群底纹，弱化处理 */
  CLUSTERS.forEach(cl => {
    if (!cl._centroid || cl.satellite) return;
    if (state.cluster === cl.id) return; // 进入簇视图后由面包屑表达，不再让底纹和节点标签打架
    const c = cl._centroid;
    const active = false;
    const dim = state.cluster && !active ? 0.25 : 1;
    const a = clamp((active ? 0.34 : 0.075) * c.fRatio, active ? 0.14 : 0.03, active ? 0.38 : 0.1) * dim;
    if (c.x < 20 || c.x > W - 20 || c.y < 10 || c.y > H - 6) return;
    ctx.font = getFont(active ? 16 : 14.5, 500);
    ctx.fillStyle = active ? `rgba(213,206,255,${a})` : `rgba(190,199,222,${a})`;
    ctx.textAlign = 'center';
    ctx.fillText(cl.name, c.x, c.y + 4);
  });
  ctx.textAlign = 'left';

  /* 节点（由远到近） */
  const sorted = NODES.slice().sort((a, b) => a._pr.z - b._pr.z);
  ctx.globalCompositeOperation = 'source-over';
  sorted.forEach(n => {
    const pr = n._pr;
    const depth = clamp((pr.z + 1.15) / 2.3, 0, 1);
    let alpha = 0.3 + 0.7 * Math.pow(depth, 0.75);
    if (state.cluster && n.c !== state.cluster) alpha *= 0.1;
    if (state.selected === n.id) alpha = 1;
    if (state.hovered === n.id) alpha = Math.max(alpha, 0.92);

    let r = (3.6 + Math.min(n.degree, 9) * 0.24) * (0.45 + 0.65 * pr.fRatio);
    r *= 1.05;
    if (state.selected === n.id) r *= 1.34;
    else if (state.hovered === n.id) r *= 1.14;
    n._rr = r;

    const cl = clusterById[n.c];
    const halo = r * 10.5;
    ctx.globalAlpha = alpha * 0.55;
    ctx.drawImage(sprites[n.c], pr.x - halo/2, pr.y - halo/2, halo, halo);

    ctx.globalAlpha = alpha;
    ctx.fillStyle = cl.color;
    ctx.beginPath(); ctx.arc(pr.x, pr.y, r * 0.95, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.92)';
    ctx.beginPath(); ctx.arc(pr.x, pr.y, Math.max(0.75, r * 0.42), 0, Math.PI * 2); ctx.fill();

    if (n.degree >= 6) {
      ctx.globalAlpha = alpha * 0.35;
      ctx.strokeStyle = cl.color;
      ctx.lineWidth = 0.6;
      const fl = r * 3.1;
      ctx.beginPath();
      ctx.moveTo(pr.x - fl, pr.y); ctx.lineTo(pr.x + fl, pr.y);
      ctx.moveTo(pr.x, pr.y - fl); ctx.lineTo(pr.x, pr.y + fl);
      ctx.stroke();
    }
    if (learned.has(n.id) && state.selected !== n.id) {
      ctx.globalAlpha = Math.max(0.36, alpha * 0.82);
      ctx.strokeStyle = 'rgba(143,231,211,.78)';
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.arc(pr.x, pr.y, r * 1.9 + 1.1, -Math.PI * 0.38, Math.PI * 1.18);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    if (state.selected === n.id) {
      ctx.strokeStyle = 'rgba(213,206,255,.72)';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 4]);
      ctx.lineDashOffset = -t * 14;
      ctx.beginPath(); ctx.arc(pr.x, pr.y, r * 2.15 + 2, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      const pulse = (Math.sin(t * 2.2) * 0.5 + 0.5);
      ctx.strokeStyle = `rgba(197,190,244,${0.06 + 0.12 * (1 - pulse)})`;
      ctx.beginPath(); ctx.arc(pr.x, pr.y, r * 2.6 + pulse * 8, 0, Math.PI * 2); ctx.stroke();
    } else if (state.hovered === n.id) {
      ctx.strokeStyle = 'rgba(213,206,255,.4)';
      ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.arc(pr.x, pr.y, r * 1.9, 0, Math.PI * 2); ctx.stroke();
    }
  });

  /* 标签 */
  drawLabels(t, sorted);
}

function labelWidth(n) {
  if (!n._w) {
    const size = W < 640 ? 12.2 : (n.c === 'libs' ? 13 : 14.5);
    ctx.font = getFont(size, 400);
    n._w = ctx.measureText(n.name).width;
  }
  return n._w;
}

function drawLabels(t, sorted) {
  const show = state.labels;
  const boxes = [];
  let placedCount = 0;
  const labelCap = W < 640 ? 22 : 34;
  const front = sorted.slice().reverse();
  const drawOne = (n, force) => {
    if (!force && !show) return;
    if (!force && placedCount >= labelCap) return;
    if (!force && n.c === 'libs' && W < 640 && state.cluster !== 'libs') return;
    if (!force && n.c === 'libs' && state.mode !== 'galaxy' && state.cluster !== 'libs') return;
    /* 主视图只展示度数最高的 10 个库标签，减少右侧星群拥挤；进入库星系后全部展开 */
    if (!force && n.c === 'libs' && state.cluster !== 'libs' && !TOP_LIB_LABELS.has(n.id)) return;
    const pr = n._pr;
    if (pr.x < -40 || pr.x > W + 40 || pr.y < -30 || pr.y > H + 30) return;
    const depth = clamp((pr.z + 1.15) / 2.3, 0, 1);
    if (!force && depth < 0.34 && n.c !== state.cluster) return;
    if (state.cluster && n.c !== state.cluster && !force) return;
    const labelSize = W < 640 ? 12.2 : (n.c === 'libs' ? 13 : 14.5);
    const w = labelWidth(n);
    const h = n.c === 'libs' ? 20 : 21;
    const gap = 8;
    const candidates = [
      {x:pr.x + n._rr + gap, y:pr.y - h/2},
      {x:pr.x - n._rr - gap - w, y:pr.y - h/2},
      {x:pr.x - w/2, y:pr.y - n._rr - gap - h},
      {x:pr.x - w/2, y:pr.y + n._rr + gap},
      {x:pr.x + n._rr * 0.82, y:pr.y - n._rr * 0.82 - h},
      {x:pr.x - n._rr * 0.82 - w, y:pr.y - n._rr * 0.82 - h},
      {x:pr.x + n._rr * 0.82, y:pr.y + n._rr * 0.82},
      {x:pr.x - n._rr * 0.82 - w, y:pr.y + n._rr * 0.82}
    ];
    if (n.c === 'libs') candidates.push(
      {x:pr.x + n._rr + gap + 18, y:pr.y - n._rr - gap - h - 10},
      {x:pr.x + n._rr + gap + 18, y:pr.y + n._rr + gap + 8}
    );
    let chosen = null;
    for (const c of candidates) {
      const box = {x:c.x - 5, y:c.y - 2.5, w:w + 10, h:h + 5};
      if (box.x < 6 || box.x + box.w > W - 6 || box.y < 4 || box.y + box.h > H - 4) continue;
      if (boxes.some(b => box.x < b.x + b.w && box.x + box.w > b.x && box.y < b.y + b.h && box.y + box.h > b.y)) continue;
      chosen = {x:c.x, y:c.y, box};
      break;
    }
    if (!chosen) return;
    boxes.push(chosen.box);
    placedCount++;
    const isSel = state.selected === n.id;
    const isHov = state.hovered === n.id;
    const bgA = isSel ? 0.94 : 0.34 + 0.3 * depth;
    ctx.fillStyle = isSel ? 'rgba(24,29,52,.95)' : `rgba(6,11,21,${bgA})`;
    roundRect(chosen.box.x, chosen.box.y, chosen.box.w, chosen.box.h, 7);
    ctx.fill();
    if (isSel || isHov) {
      ctx.strokeStyle = isSel ? 'rgba(210,203,255,.5)' : 'rgba(210,203,255,.2)';
      ctx.lineWidth = 1;
      roundRect(chosen.box.x, chosen.box.y, chosen.box.w, chosen.box.h, 7);
      ctx.stroke();
    } else if (learned.has(n.id)) {
      ctx.strokeStyle = 'rgba(143,231,211,.24)';
      ctx.lineWidth = 1;
      roundRect(chosen.box.x, chosen.box.y, chosen.box.w, chosen.box.h, 7);
      ctx.stroke();
    }
    ctx.font = getFont(labelSize, isSel ? 500 : 400);
    ctx.fillStyle = isSel ? '#ffffff' : `rgba(233,237,248,${0.58 + 0.38 * depth})`;
    ctx.textAlign = 'left';
    ctx.fillText(n.name, chosen.x, chosen.y + h/2 + 4);
  };
  const sel = state.selected && nodeById[state.selected];
  const hov = state.hovered && nodeById[state.hovered];
  if (sel) drawOne(sel, true);
  if (hov && hov !== sel) drawOne(hov, true);
  front.forEach(n => { if (n !== sel && n !== hov) drawOne(n, false); });
}

function roundRect(x, y, w, h, r) {
  const rr = Math.min(r, w/2, h/2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

/* ============================================================
   5. 动效循环
   ============================================================ */
let lastT = performance.now();
let lastDraw = 0;
function tick(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000);
  lastT = now;
  const sec = now / 1000;

  /* 布局过渡：只有还在移动时才继续重绘 */
  let moving = false;
  const k = 1 - Math.exp(-dt * 5);
  const kc = 1 - Math.exp(-dt * 3.4);
  NODES.forEach(n => {
    n.p.x += (n.tx - n.p.x) * k;
    n.p.y += (n.ty - n.p.y) * k;
    n.p.z += (n.tz - n.p.z) * k;
    if (Math.abs(n.tx - n.p.x) + Math.abs(n.ty - n.p.y) + Math.abs(n.tz - n.p.z) > 0.0007) moving = true;
  });

  state.camX += (state.targetCamX - state.camX) * kc;
  state.camY += (state.targetCamY - state.camY) * kc;
  state.camZ += (state.targetCamZ - state.camZ) * kc;
  if (Math.abs(state.targetCamX - state.camX) + Math.abs(state.targetCamY - state.camY) + Math.abs(state.targetCamZ - state.camZ) > 0.0007) moving = true;

  /* 拖拽惯性 */
  const spinning = !dragState && !state.focusing &&
    (Math.abs(state.spinYaw) + Math.abs(state.spinPitch) > 0.00002);
  if (spinning) {
    state.yaw += state.spinYaw * dt;
    state.pitch = clamp(state.pitch + state.spinPitch * dt, -1.45, 1.45);
    const damp = Math.exp(-dt / 240);
    state.spinYaw *= damp;
    state.spinPitch *= damp;
    if (Math.abs(state.spinYaw) + Math.abs(state.spinPitch) <= 0.00002) {
      state.spinYaw = 0; state.spinPitch = 0;
    }
  }

  /* 聚焦旋转 */
  if (state.focusing) {
    let dy = state.targetYaw - state.yaw;
    dy = ((dy + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
    let dp = state.targetPitch - state.pitch;
    const kf = 1 - Math.exp(-dt * 4.2);
    state.yaw += dy * kf;
    state.pitch += dp * kf;
    if (Math.abs(dy) < 0.004 && Math.abs(dp) < 0.004) state.focusing = false;
  } else if (state.auto && !state.selected && now > state.pauseUntil && !dragState) {
    state.yaw += dt * 0.068;
  }

  state.zoomCur += (state.zoomTarget - state.zoomCur) * (1 - Math.exp(-dt * 7));

  const zooming = Math.abs(state.zoomTarget - state.zoomCur) > 0.0006;
  const autoMoving = state.auto && !state.selected && now > state.pauseUntil && !dragState;
  const interactive = moving || zooming || state.focusing || spinning || !!dragState || pointers.size > 0;
  const ambient = !interactive && (autoMoving || state.flow || !!state.selected);
  const active = interactive || ambient;

  /* 帧预算：交互帧 60fps，环境动画 24–30fps，后台标签页不绘制。
     这样既保留星云呼吸感，也避免空闲时持续烧 CPU/GPU。 */
  const ambientInterval = window.innerWidth <= 880 ? 1000 / 24 : 1000 / 30;
  const due = needsRender || interactive || (now - lastDraw >= ambientInterval);
  if ((active || needsRender) && due && document.visibilityState !== 'hidden') {
    drawFrame(sec);
    lastDraw = now;
    needsRender = false;
  }
  requestAnimationFrame(tick);
}

/* ============================================================
   6. 交互
   ============================================================ */
let dragState = null;
let pinch = null;
const pointers = new Map();

function hitNode(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const mx = clientX - rect.left, my = clientY - rect.top;
  let best = null, bestD = Infinity;
  NODES.forEach(n => {
    if (!n._pr) return;
    const d = Math.hypot(n._pr.x - mx, n._pr.y - my);
    const thres = Math.max(10, (n._rr || 4) + 8);
    if (d < thres && d < bestD) { bestD = d; best = n; }
  });
  return best;
}

/* 悬停速览：桌面端在光标旁给出“这条星为什么值得点”的上下文 */
const nodePeek = document.getElementById('nodePeek');
let peekId = null;
let peekHideTimer = 0;
function hideNodePeek() {
  peekId = null;
  if (!nodePeek) return;
  nodePeek.classList.remove('on');
  clearTimeout(peekHideTimer);
  peekHideTimer = setTimeout(() => { if (!nodePeek.classList.contains('on')) nodePeek.hidden = true; }, 140);
}
function showNodePeek(n, clientX, clientY) {
  if (!nodePeek || !n) { hideNodePeek(); return; }
  if (!window.matchMedia || !window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  peekId = n.id;
  clearTimeout(peekHideTimer);
  const cl = clusterById[n.c] || {name:'知识库', color:'#fbbf24'};
  nodePeek.innerHTML = `
    <div class="peek-name" style="--peek-color:${cl.color}"><i></i><span>${esc(n.name)}</span></div>
    <div class="peek-meta">${esc(cl.name)} · ${LEVEL_LABEL[n.level] || '进阶'} · ${n.degree} 条关联${learned.has(n.id) ? ' · 已掌握' : ''}</div>
    <div class="peek-desc">${esc(n.desc || '')}</div>
    <div class="peek-cta">点击展开详情 · 双击设为中心</div>`;
  nodePeek.hidden = false;
  const host = document.getElementById('main');
  const r = host ? host.getBoundingClientRect() : {left:0, top:0, width:window.innerWidth, height:window.innerHeight};
  let left = clientX - r.left + 18;
  let top = clientY - r.top + 16;
  nodePeek.style.left = '0px'; nodePeek.style.top = '0px';
  requestAnimationFrame(() => {
    if (peekId !== n.id) return;
    const w = nodePeek.offsetWidth || 220, h = nodePeek.offsetHeight || 100;
    left = Math.max(10, Math.min(left, r.width - w - 10));
    top = Math.max(10, Math.min(top, r.height - h - 10));
    nodePeek.style.left = left + 'px';
    nodePeek.style.top = top + 'px';
    nodePeek.classList.add('on');
  });
}

canvas.addEventListener('pointerdown', e => {
  if (e.button !== 0 && e.pointerType === 'mouse') return;
  hideNodePeek();
  canvas.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, {x:e.clientX, y:e.clientY});
  if (pointers.size === 1) {
    dragState = {x:e.clientX, y:e.clientY, moved:0, startX:e.clientX, startY:e.clientY, vx:0, vy:0, lastT:performance.now()};
    state.spinYaw = 0; state.spinPitch = 0;
    canvas.classList.add('dragging');
    state.focusing = false;
  } else if (pointers.size === 2) {
    dragState = null;
    const arr = Array.from(pointers.values());
    pinch = {d: Math.hypot(arr[0].x - arr[1].x, arr[0].y - arr[1].y), z: state.zoomTarget};
  }
});

canvas.addEventListener('pointermove', e => {
  if (!pointers.has(e.pointerId)) {
    const hit = hitNode(e.clientX, e.clientY);
    const id = hit ? hit.id : null;
    if (id !== state.hovered) {
      state.hovered = id;
      canvas.style.cursor = id ? 'pointer' : 'grab';
      if (id) showNodePeek(hit, e.clientX, e.clientY);
      else hideNodePeek();
      needsRender = true;
    }
    return;
  }
  pointers.set(e.pointerId, {x:e.clientX, y:e.clientY});
  if (pointers.size === 2 && pinch) {
    const arr = Array.from(pointers.values());
    const d = Math.hypot(arr[0].x - arr[1].x, arr[0].y - arr[1].y);
    state.zoomTarget = clamp(pinch.z * (d / Math.max(1, pinch.d)), 0.55, 2.4);
    updateZoomLabel();
    return;
  }
  if (dragState) {
    const now = performance.now();
    const dx = e.clientX - dragState.x;
    const dy = e.clientY - dragState.y;
    const dt = Math.max(8, now - (dragState.lastT || now));
    dragState.vx = dx / dt;
    dragState.vy = dy / dt;
    dragState.lastT = now;
    dragState.moved += Math.abs(dx) + Math.abs(dy);
    dragState.x = e.clientX; dragState.y = e.clientY;
    state.yaw += dx * 0.0062;
    state.pitch = clamp(state.pitch + dy * 0.0052, -1.45, 1.45);
    state.pauseUntil = performance.now() + 2500;
  }
});

function endPointer(e) {
  if (dragState && dragState.moved < 7 && pointers.size === 1) {
    const hit = hitNode(e.clientX, e.clientY);
    if (hit) { selectNode(hit.id); }
    else { clearSelection(); }
  }
  if (dragState && dragState.moved >= 7 && pointers.size === 1 &&
      performance.now() - dragState.lastT < 90) {
    state.spinYaw = clamp(dragState.vx * 0.0062, -0.012, 0.012);
    state.spinPitch = clamp(dragState.vy * 0.0052, -0.009, 0.009);
  }
  pointers.delete(e.pointerId);
  if (pointers.size < 2) pinch = null;
  if (pointers.size === 0) {
    dragState = null;
    canvas.classList.remove('dragging');
    const hit = hitNode(e.clientX, e.clientY);
    state.hovered = hit ? hit.id : null;
    canvas.style.cursor = hit ? 'pointer' : 'grab';
    if (hit) showNodePeek(hit, e.clientX, e.clientY); else hideNodePeek();
    needsRender = true;
  }
}
canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', e => {
  pointers.delete(e.pointerId);
  dragState = null; pinch = null;
  canvas.classList.remove('dragging');
});
canvas.addEventListener('pointerleave', () => {
  hideNodePeek();
  if (!dragState) { state.hovered = null; canvas.style.cursor = 'grab'; needsRender = true; }
});
canvas.addEventListener('dblclick', e => {
  const hit = hitNode(e.clientX, e.clientY);
  if (hit) focusNode(hit);
});
canvas.addEventListener('wheel', e => {
  e.preventDefault();
  state.zoomTarget = clamp(state.zoomTarget * Math.exp(-e.deltaY * 0.0012), 0.55, 2.4);
  updateZoomLabel();
}, {passive:false});

/* 画布键盘操作：方向键旋转，加减号缩放 */
canvas.addEventListener('keydown', e => {
  const step = e.shiftKey ? 0.16 : 0.075;
  let handled = true;
  if (e.key === 'ArrowLeft') state.yaw -= step;
  else if (e.key === 'ArrowRight') state.yaw += step;
  else if (e.key === 'ArrowUp') state.pitch = clamp(state.pitch - step * 0.75, -1.45, 1.45);
  else if (e.key === 'ArrowDown') state.pitch = clamp(state.pitch + step * 0.75, -1.45, 1.45);
  else if (e.key === '+' || e.key === '=') { state.zoomTarget = clamp(state.zoomTarget * 1.12, 0.55, 2.4); updateZoomLabel(); }
  else if (e.key === '-' || e.key === '_') { state.zoomTarget = clamp(state.zoomTarget / 1.12, 0.55, 2.4); updateZoomLabel(); }
  else handled = false;
  if (!handled) return;
  e.preventDefault();
  state.focusing = false;
  state.spinYaw = 0; state.spinPitch = 0;
  state.pauseUntil = performance.now() + 2500;
  needsRender = true;
});

function updateZoomLabel() {
  document.getElementById('zoomLabel').textContent = Math.round(state.zoomTarget * 100) + '%';
}

/* ============================================================
   7. UI：侧栏 / 详情 / 搜索 / 路线 / 导出
   ============================================================ */
function renderSidebar() {
  const list = document.getElementById('clusterList');
  list.innerHTML = CLUSTERS.map(cl => {
    const count = NODES.filter(n => n.c === cl.id).length;
    return `<button class="cluster-btn ${cl.satellite ? 'cluster-wide' : ''} ${state.cluster === cl.id ? 'on' : ''}" data-cluster="${cl.id}" aria-pressed="${state.cluster === cl.id}" title="${esc(cl.hint)}">
      <i style="background:${cl.color};box-shadow:0 0 9px ${cl.color}"></i>
      <span>${cl.name}</span><b>${count}</b></button>`;
  }).join('');
  list.querySelectorAll('[data-cluster]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.cluster;
      setCluster(state.cluster === id ? null : id);
    });
  });

  const sources = Object.keys(SOURCES).slice(0, 4);
  document.getElementById('sourceList').innerHTML = sources.map(key => {
    const s = SOURCES[key];
    return `<a class="source-item" href="${s.url}" target="_blank" rel="noopener">
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/></svg>
      <span>${esc(s.name)}<small>${esc(s.note)}</small></span>
    </a>`;
  }).join('');
}

function setCluster(id) {
  if (id && !clusterById[id]) id = null;
  const prev = state.cluster;
  state.cluster = id;
  if (id && state.selected) {
    const sel = nodeById[state.selected];
    if (!sel || sel.c !== id) clearSelection();
  }
  document.querySelectorAll('[data-cluster]').forEach(btn => {
    btn.classList.toggle('on', btn.dataset.cluster === id);
    btn.classList.toggle('dim', !!id && btn.dataset.cluster !== id);
    btn.setAttribute('aria-pressed', String(btn.dataset.cluster === id));
  });
  document.getElementById('crumbCluster').textContent = id ? clusterById[id].name : '全部知识簇';
  const pageTitle = document.getElementById('pageTitle');
  const pageLede = document.getElementById('pageLede');
  if (pageTitle) pageTitle.textContent = id === 'libs' ? 'Python 库星系' : 'Python 知识星系';
  if (pageLede) pageLede.textContent = id === 'libs'
    ? `${NODES.filter(n => n.c === 'libs').length} 个常用库，从数据处理、Web 到 AI 与工具链，各有自己的轨道`
    : '从变量出发，看见语法、抽象与并发如何相连';
  const homeNav = document.getElementById('navHome');
  const libNav = document.getElementById('navLibrary');
  if (homeNav) {
    homeNav.classList.toggle('on', id !== 'libs');
    if (id === 'libs') homeNav.removeAttribute('aria-current');
    else homeNav.setAttribute('aria-current', 'page');
  }
  if (libNav) {
    libNav.classList.toggle('on', id === 'libs');
    if (id === 'libs') libNav.setAttribute('aria-current', 'page');
    else libNav.removeAttribute('aria-current');
  }
  if (id === 'libs') {
    const sc = satelliteCenter(state.mode);
    state.targetCamX = sc[0]; state.targetCamY = sc[1]; state.targetCamZ = sc[2];
    state.targetYaw = 0; state.targetPitch = 0;
    state.zoomTarget = libraryZoom(state.mode);
    const zl = document.getElementById('zoomLabel'); if (zl) zl.textContent = Math.round(state.zoomTarget * 100) + '%';
    state.focusing = true; state.pauseUntil = performance.now() + 7000;
  } else if (id) {
    /* 选中任意知识簇时把镜头送到该簇质心，避免新簇藏在星图边缘 */
    const layout = LAYOUTS[state.mode] || {};
    const members = NODES.filter(n => n.c === id);
    const pts = members.map(n => layout[n.id]).filter(Boolean);
    if (pts.length) {
      const cx = pts.reduce((s, p) => s + p.x, 0) / pts.length;
      const cy = pts.reduce((s, p) => s + p.y, 0) / pts.length;
      const cz = pts.reduce((s, p) => s + p.z, 0) / pts.length;
      state.targetCamX = cx; state.targetCamY = cy; state.targetCamZ = cz;
      state.targetYaw = 0; state.targetPitch = 0;
      state.zoomTarget = id === 'typesys' || id === 'quality' ? 1.42 : 1.28;
      const zl = document.getElementById('zoomLabel'); if (zl) zl.textContent = Math.round(state.zoomTarget * 100) + '%';
      state.focusing = true; state.pauseUntil = performance.now() + 7000;
    }
  } else if (prev) {
    state.targetCamX = 0; state.targetCamY = 0; state.targetCamZ = 0;
    state.targetYaw = 0; state.targetPitch = 0;
    state.zoomTarget = 1;
    const zl = document.getElementById('zoomLabel'); if (zl) zl.textContent = '100%';
    state.focusing = true; state.pauseUntil = performance.now() + 7000;
  }
  needsRender = true;
  syncUrl();
  if (window.innerWidth <= 880) closeSidebar();
}

function renderStats() {
  document.getElementById('statNodes').textContent = NODES.length;
  document.getElementById('statEdges').textContent = edgeList.length;
  document.getElementById('statSources').textContent = Object.keys(SOURCES).length;
  document.getElementById('sourceCount').textContent = Object.keys(SOURCES).length;
  document.getElementById('clusterCount').textContent = CLUSTERS.length;
  document.getElementById('navAllCount').textContent = NODES.length;
  document.getElementById('navLibCount').textContent = NODES.filter(n => n.c === 'libs').length;
  const routeCount = document.getElementById('navRouteCount');
  if (routeCount) routeCount.textContent = `${PATHS.length} 站`;
  const learnedTotal = document.getElementById('learnedTotal');
  if (learnedTotal) learnedTotal.textContent = NODES.length;
  renderProgress();
  const kbCount = NODES.filter(n => n.imported).length;
  const badge = document.getElementById('kbBadge');
  if (badge) badge.textContent = kbCount;
  document.getElementById('sideLine').innerHTML = `以 ${NODES.length} 个知识点为星，<br>绘制一条自己的 Python 轨道。`;
}

function renderProgress() {
  const total = NODES.length || 1;
  const pct = Math.round(learned.size / total * 100);
  const ring = document.getElementById('progressRing');
  const label = document.getElementById('progressPct');
  const count = document.getElementById('learnedCount');
  const totalEl = document.getElementById('learnedTotal');
  if (ring) ring.style.setProperty('--p', pct);
  if (label) label.textContent = `${pct}%`;
  if (count) count.textContent = learned.size;
  if (totalEl) totalEl.textContent = NODES.length;
  const card = document.getElementById('progressCard');
  if (card) card.title = `已掌握 ${learned.size} / ${NODES.length} 个知识点`;
}

function toggleLearned(id) {
  const n = nodeById[id];
  if (!n) return;
  if (learned.has(id)) {
    learned.delete(id);
    toast('已取消掌握标记');
  } else {
    learned.add(id);
    toast('已标记掌握 · 进度已保存');
  }
  saveLearned();
  renderProgress();
  renderDialogs();
  if (state.selected === id) {
    const body = detail.querySelector('.detail-body');
    const scroll = body ? body.scrollTop : 0;
    openDetail(n);
    requestAnimationFrame(() => {
      const nextBody = detail.querySelector('.detail-body');
      if (nextBody) nextBody.scrollTop = scroll;
    });
  }
  needsRender = true;
}

function suggestNext(n) {
  if (!n) return null;
  const ordered = n.adj
    .map(a => ({node:nodeById[a.id], kind:a.kind}))
    .filter(x => x.node && !learned.has(x.node.id))
    .sort((a, b) => (KIND_ORDER[a.kind] - KIND_ORDER[b.kind]) || (b.node.degree - a.node.degree));
  if (ordered.length) return ordered[0].node;
  return NODES.find(x => x.c === n.c && !learned.has(x.id) && x.id !== n.id) || null;
}

function highlightCode(code) {
  const re = /#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:False|None|True|and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|case|nonlocal|not|or|pass|raise|return|try|while|with|yield)\b|\b\d[\d_]*(?:\.\d+)?\b/g;
  let out = '', last = 0, m;
  while ((m = re.exec(code))) {
    out += esc(code.slice(last, m.index));
    const tok = m[0];
    if (tok[0] === '#') out += `<span class="tok-c">${esc(tok)}</span>`;
    else if (tok[0] === '"' || tok[0] === "'") out += `<span class="tok-s">${esc(tok)}</span>`;
    else if (/^\d/.test(tok)) out += `<span class="tok-n">${esc(tok)}</span>`;
    else out += `<span class="tok-k">${esc(tok)}</span>`;
    last = m.index + tok.length;
  }
  out += esc(code.slice(last));
  return out;
}

function selectNode(id) {
  const n = nodeById[id];
  if (!n) return;
  if (state.cluster && n.c !== state.cluster) setCluster(null);
  state.selected = id;
  needsRender = true;
  openDetail(n);
  syncUrl();
}

function clearSelection() {
  state.selected = null;
  state.spinYaw = 0; state.spinPitch = 0;
  hideNodePeek();
  detail.classList.remove('open');
  detail.setAttribute('aria-hidden', 'true');
  needsRender = true;
  syncUrl();
}

function videoFromId(id) {
  const meta = VIDEO_META[id];
  return meta ? {id, title:meta[0], dur:meta[1]} : null;
}

function videoGuideFor(n) {
  const list = (VIDEO_GUIDES[n.c] || []).filter(id => VIDEO_META[id]);
  if (!list.length) return null;
  const wanted = VIDEO_NODE[n.id];
  const featuredId = VIDEO_META[wanted] ? wanted : list[0];
  const featured = videoFromId(featuredId);
  if (!featured) return null;
  const related = list.filter(id => id !== featuredId).slice(0, 2).map(videoFromId).filter(Boolean);
  return {featured, related};
}

function renderVideoBlock(n, cl) {
  const guide = videoGuideFor(n);
  if (!guide) return '';
  const {featured, related} = guide;
  const bili = 'https://www.bilibili.com/video/' + featured.id;
  const search = 'https://search.bilibili.com/all?keyword=' + encodeURIComponent('Python ' + n.name);
  const eyebrow = VIDEO_NODE[n.id] ? '针对性推荐' : '本簇推荐 · ' + cl.name;
  return `
      <div class="video-block">
        <div class="video-head"><span>视频讲解 / VIDEO</span><small>B 站精选 · 新窗口播放</small></div>
        <a class="video-card" href="${bili}" target="_blank" rel="noopener" aria-label="在 B 站观看：${esc(featured.title)}">
          <span class="video-cover" style="--vc:${cl.color}">
            <span class="video-badge">B站</span>
            <span class="video-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span>
            <span class="video-duration">${esc(featured.dur)}</span>
          </span>
          <span class="video-copy">
            <span class="video-eyebrow">${esc(eyebrow)}</span>
            <b>${esc(featured.title)}</b>
            <small>视频讲解 · ${esc(featured.dur)}</small>
          </span>
          <span class="video-open">↗</span>
        </a>
        ${related.length ? `<div class="video-related"><span>相关视频</span>${related.map(v => `<a href="https://www.bilibili.com/video/${v.id}" target="_blank" rel="noopener">${esc(v.title)}</a>`).join('')}<a class="video-search" href="${search}" target="_blank" rel="noopener">搜更多 ↗</a></div>` : ''}
      </div>`;
}

function openDetail(n) {
  const cl = clusterById[n.c] || {color:'#fbbf24', name:'我的知识库', en:'MY KNOWLEDGE BASE'};
  const within = NODES.filter(x => x.c === n.c).findIndex(x => x.id === n.id) + 1;
  const neighbors = n.adj
    .filter(nb => nodeById[nb.id])
    .sort((a, b) => (KIND_ORDER[a.kind] - KIND_ORDER[b.kind]) || (nodeById[a.id].name > nodeById[b.id].name ? 1 : -1));
  const src = SOURCES[n.src];
  const isImported = !!n.imported;
  const hasCode = !!(n.code && n.code.trim());
  const hasWarn = !!(n.warn && n.warn.trim());
  const origin = n.origin || '本地资料';
  const nbHtml = neighbors.map(nb => {
    const t = nodeById[nb.id];
    const tc = clusterById[t.c] || cl;
    return `<button class="nb" data-goto="${t.id}">
      <i style="background:${tc.color};box-shadow:0 0 7px ${tc.color}"></i>
      <span>${esc(t.name)}</span><small>${esc(tc.name)} · ${KIND_LABEL[nb.kind] || '相关'}</small>
    </button>`;
  }).join('') || '<div class="soft-note">这个概念暂时是孤立星点。</div>';

  const codeHtml = hasCode ? `
      <div class="code-card">
        <div class="code-head"><span>${isImported ? 'NOTE / CODE' : 'PYTHON'}</span><button data-copy><span>复制</span></button></div>
        <pre><code>${highlightCode(n.code)}</code></pre>
      </div>` : '';
  const warnHtml = hasWarn ? `
      <div class="caution"><strong>易错点 / PITFALL</strong><p>${esc(n.warn)}</p></div>` : '';
  const sourceHtml = src ? `
      <a class="source-card" href="${src.url}" target="_blank" rel="noopener">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/></svg>
        <span><strong>${esc(src.name)}</strong><small>${esc(src.note)}</small></span>
        <em>↗</em>
      </a>` : `
      <div class="origin-card">
        <span class="origin-mark">${isImported ? 'KB' : 'PY'}</span>
        <span><strong>${esc(origin)}</strong><small>来自你上传的本地资料 · 仅保存在当前浏览器</small></span>
      </div>`;

  detail.innerHTML = `
    <div class="detail-head">
      <span class="detail-cluster"><i style="background:${cl.color};box-shadow:0 0 8px ${cl.color}"></i><span>${esc(cl.name)} / ${esc(cl.en)}</span></span>
      <span class="detail-head-actions">
        <button class="detail-close detail-share" data-share aria-label="分享这个知识点" title="分享这个知识点"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5"/><path d="M5 14v4.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V14"/></svg></button>
        <button class="detail-close" data-close-detail aria-label="关闭"><span>×</span></button>
      </span>
    </div>
    <div class="detail-body">
      <div class="d-kicker">${isImported ? 'IMPORTED' : esc(cl.en)} · ${pad2(within)}</div>
      <h2>${esc(n.name)}</h2>
      <div class="detail-en">${esc(n.en || 'IMPORTED NOTE')}</div>
      <div class="tags">
        <span class="tag lv lv${n.level || 2}">${LEVEL_LABEL[n.level] || '进阶'}</span>
        <span class="tag">${n.degree} 条关联</span>
        ${learned.has(n.id) ? '<span class="tag learned">已掌握</span>' : ''}
        ${isImported ? `<span class="tag" title="${esc(origin)}">来自 ${esc(origin)}</span>` : '<span class="tag">PY 3.15</span>'}
      </div>
      <p class="detail-desc"${isImported ? ' style="white-space:pre-line"' : ''}>${esc(n.desc)}</p>
      <button class="learn-toggle ${learned.has(n.id) ? 'on' : ''}" data-learn aria-pressed="${learned.has(n.id)}">
        <span class="learn-ico">✓</span>
        <span>${learned.has(n.id) ? '已掌握 · 点击取消' : '标记为已掌握'}</span>
        <small>记录到本机</small>
      </button>
      ${renderVideoBlock(n, cl)}
      ${codeHtml}
      ${warnHtml}
      <h3><span>关联星点</span><small>${neighbors.length}</small></h3>
      <div class="neighbors">${nbHtml}</div>
      <h3><span>${isImported ? '资料出处' : '来源'}</span></h3>
      ${sourceHtml}
      <p class="soft-note">${isImported ? '这段内容来自你上传的资料，解析结果仅保存在当前浏览器；点击「设为中心」可在星图中定位。' : '示例代码用于说明概念，运行前请按你的项目环境调整路径、编码与依赖。'}</p>
    </div>
    <div class="detail-foot">
      <button class="btn-ghost" data-close-detail><span>关闭</span></button>
      <button class="btn-ghost" data-next><span>下一站</span></button>
      <button class="btn-accent" data-center><span>设为中心</span></button>
    </div>`;

  detail.classList.add('open');
  detail.setAttribute('aria-hidden', 'false');
  state.spinYaw = 0; state.spinPitch = 0;
  const detailBody = detail.querySelector('.detail-body');
  if (detailBody) detailBody.scrollTop = 0;
  needsRender = true;
  detail.querySelectorAll('[data-close-detail]').forEach(b => b.addEventListener('click', clearSelection));
  const shareBtn = detail.querySelector('[data-share]');
  if (shareBtn) shareBtn.addEventListener('click', shareCurrent);
  detail.querySelector('[data-center]').addEventListener('click', () => focusNode(n));
  const learnBtn = detail.querySelector('[data-learn]');
  if (learnBtn) learnBtn.addEventListener('click', () => toggleLearned(n.id));
  const nextBtn = detail.querySelector('[data-next]');
  if (nextBtn) nextBtn.addEventListener('click', () => {
    const next = suggestNext(n);
    if (next) focusNode(next);
    else toast('这个星簇已经全部掌握，去别的轨道看看');
  });
  detail.querySelectorAll('[data-goto]').forEach(b => b.addEventListener('click', () => {
    const target = nodeById[b.dataset.goto];
    if (target) focusNode(target);
  }));
  const copyBtn = detail.querySelector('[data-copy]');
  if (copyBtn) copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(n.code);
      copyBtn.querySelector('span').textContent = '已复制';
      toast('示例代码已复制');
      setTimeout(() => { copyBtn.querySelector('span').textContent = '复制'; }, 1600);
    } catch (err) {
      toast('复制失败，请手动选择代码');
    }
  });
}

function focusNode(n) {
  if (window.innerWidth <= 880) closeSidebar();
  if (state.cluster && n.c !== state.cluster) setCluster(null);
  if (n.c === 'libs' && state.cluster !== 'libs') setCluster('libs');
  const p = (LAYOUTS[state.mode] && LAYOUTS[state.mode][n.id]) || n.p;
  if (!p) return;
  if (n.c === 'libs') {
    state.targetYaw = 0;
    state.targetPitch = 0;
  } else {
    const fx = p.x - state.targetCamX, fy = p.y - state.targetCamY, fz = p.z - state.targetCamZ;
    state.targetYaw = Math.atan2(-fx, fz);
    state.targetPitch = clamp(Math.atan2(fy, Math.hypot(fx, fz)), -1.45, 1.45);
  }
  state.focusing = true;
  state.pauseUntil = performance.now() + 7000;
  selectNode(n.id);
}

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('on'), 1800);
}

/* 搜索 */
let searchIndex = 0, searchResults = [];
function searchNodes(q) {
  q = q.trim().toLowerCase();
  if (!q) return [];
  const scored = [];
  NODES.forEach(n => {
    const cl = clusterById[n.c];
    const name = n.name.toLowerCase();
    const en = (n.en || '').toLowerCase();
    let score = 0;
    if (name === q) score = 100;
    else if (name.startsWith(q)) score = 72;
    else if (name.includes(q)) score = 52;
    else if (en.includes(q)) score = 34;
    else if ((n.desc || '').toLowerCase().includes(q)) score = 16;
    else if ((cl ? cl.name : '').toLowerCase().includes(q)) score = 12;
    if (score) scored.push({n, score, len:name.length});
  });
  return scored
    .sort((a, b) => b.score - a.score || a.len - b.len || (a.n.name > b.n.name ? 1 : -1))
    .slice(0, 10)
    .map(x => x.n);
}
function hideSearchPop() {
  searchPop.hidden = true;
  searchInput.setAttribute('aria-expanded', 'false');
  searchInput.removeAttribute('aria-activedescendant');
}
function renderSearch() {
  const q = searchInput.value;
  searchResults = searchNodes(q);
  searchIndex = 0;
  if (!q.trim()) { hideSearchPop(); return; }
  searchPop.hidden = false;
  searchInput.setAttribute('aria-expanded', 'true');
  if (!searchResults.length) {
    searchPop.innerHTML = '<div class="search-empty" role="status">没有找到匹配的知识点</div>';
    searchInput.removeAttribute('aria-activedescendant');
    return;
  }
  searchPop.innerHTML = searchResults.map((n, i) => {
    const cl = clusterById[n.c] || {name:'知识库', color:'#fbbf24'};
    return `<button class="search-item ${i === searchIndex ? 'on' : ''}" id="search-opt-${n.id}" role="option" aria-selected="${i === searchIndex}" tabindex="-1" data-search="${n.id}">
      <i style="background:${cl.color};box-shadow:0 0 7px ${cl.color}"></i>
      <span>${esc(n.name)}</span><small>${esc(cl.name)} · ${LEVEL_LABEL[n.level] || '进阶'}</small>
    </button>`;
  }).join('');
  searchInput.setAttribute('aria-activedescendant', 'search-opt-' + searchResults[0].id);
  searchPop.querySelectorAll('[data-search]').forEach(btn => {
    btn.addEventListener('mousedown', e => {
      e.preventDefault();
      const n = nodeById[btn.dataset.search];
      hideSearchPop();
      if (n) focusNode(n);
    });
  });
}
searchInput.addEventListener('input', renderSearch);
searchInput.addEventListener('focus', renderSearch);
searchInput.addEventListener('keydown', e => {
  if (e.key === 'Escape') { hideSearchPop(); searchInput.blur(); return; }
  if (!searchResults.length) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    searchIndex = (searchIndex + (e.key === 'ArrowDown' ? 1 : -1) + searchResults.length) % searchResults.length;
    searchPop.querySelectorAll('.search-item').forEach((el, i) => {
      const on = i === searchIndex;
      el.classList.toggle('on', on);
      el.setAttribute('aria-selected', String(on));
      if (on) {
        searchInput.setAttribute('aria-activedescendant', el.id);
        el.scrollIntoView({block:'nearest'});
      }
    });
  } else if (e.key === 'Enter') {
    e.preventDefault();
    const n = searchResults[searchIndex];
    if (n) { hideSearchPop(); focusNode(n); }
  }
});
document.addEventListener('click', e => {
  if (!e.target.closest('.search')) hideSearchPop();
  else if (e.target === searchInput) renderSearch();
});

/* 侧栏 & 顶部按钮 */
document.getElementById('clusterList').addEventListener('click', () => {});
document.getElementById('routeBtn').addEventListener('click', () => openDialog('routeDialog'));
document.getElementById('navHome').addEventListener('click', () => {
  setCluster(null);
  clearSelection();
  setMode('galaxy');
  state.zoomTarget = 1;
  updateZoomLabel();
  state.yaw = -0.55;
  state.pitch = -0.22;
  state.targetYaw = -0.55;
  state.targetPitch = -0.22;
  state.targetCamX = 0; state.targetCamY = 0; state.targetCamZ = 0;
  needsRender = true;
});
document.getElementById('navRoute').addEventListener('click', () => openDialog('routeDialog'));
document.getElementById('navLibrary').addEventListener('click', () => {
  clearSelection();
  setCluster('libs');
  needsRender = true;
});
document.getElementById('navAll').addEventListener('click', () => openDialog('allDialog'));
document.getElementById('aboutBtn').addEventListener('click', () => openDialog('aboutDialog'));
document.getElementById('metaAbout').addEventListener('click', () => openDialog('aboutDialog'));

document.getElementById('progressReset').addEventListener('click', () => {
  if (!learned.size) { toast('还没有学习进度'); return; }
  learned.clear();
  saveLearned();
  renderProgress();
  renderDialogs();
  if (state.selected && nodeById[state.selected]) openDetail(nodeById[state.selected]);
  needsRender = true;
  toast('学习进度已重置');
});
document.getElementById('randomBtn').addEventListener('click', roamRandom);
function roamRandom() {
  const pool = NODES.filter(n => !learned.has(n.id) && n.c !== 'kb');
  const fallback = NODES.filter(n => n.c !== 'kb');
  const list = pool.length ? pool : fallback;
  const pick = list[Math.floor(Math.random() * list.length)];
  if (pick) {
    focusNode(pick);
    toast(`漫游到「${pick.name}」`);
  }
}

function openDialog(id) {
  const d = document.getElementById(id);
  if (!d || d.open) return;
  if (window.innerWidth <= 880) closeSidebar();
  d.showModal();
  const body = d.querySelector(".dlg-body");
  if (body) { body.setAttribute("tabindex", "-1"); body.focus({preventScroll:true}); }
}
document.querySelectorAll('dialog').forEach(d => {
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
});
document.querySelectorAll('.dlg-close, [data-close]').forEach(b => {
  b.addEventListener('click', () => {
    const d = b.closest('dialog');
    if (d) d.close();
  });
});

document.getElementById('fsBtn').addEventListener('click', async () => {
  try {
    if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
    else await document.exitFullscreen();
  } catch (err) { toast('当前环境不支持全屏'); }
});

function setSidebarOpen(open) {
  const sb = document.getElementById('sidebar');
  const scrim = document.getElementById('scrim');
  const btn = document.getElementById('menuBtn');
  sb.classList.toggle('open', open);
  scrim.classList.toggle('on', open);
  if (btn) {
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? '关闭侧栏' : '打开侧栏');
  }
}
document.getElementById('menuBtn').addEventListener('click', () => {
  const sb = document.getElementById('sidebar');
  setSidebarOpen(!sb.classList.contains('open'));
});
document.getElementById('scrim').addEventListener('click', () => {
  setSidebarOpen(false);
});

/* ===== 本地知识库 UI ===== */
const kbDialog = document.getElementById('kbDialog');
const kbFileInput = document.getElementById('kbFile');
const kbDrop = document.getElementById('kbDrop');
const kbPaste = document.getElementById('kbPaste');
const kbPendingList = document.getElementById('kbPending');
const kbExistingList = document.getElementById('kbExisting');
const kbCommitBtn = document.getElementById('kbCommit');
const kbClearBtn = document.getElementById('kbClear');
let pendingDocs = [];

function openKbDialog() {
  renderKbDialog();
  openDialog('kbDialog');
}

function renderKbDialog() {
  if (!kbDialog) return;
  const pendingCount = pendingDocs.reduce((n, d) => n + d.nodes.length, 0);
  const savedCount = kbDocs.reduce((n, d) => n + d.nodes.length, 0);
  const existingWrap = document.getElementById('kbExistingWrap');
  if (existingWrap) existingWrap.hidden = !kbDocs.length;
  document.getElementById('kbSummary').innerHTML =
    `<span>待导入 ${pendingDocs.length} 份资料</span><b>${pendingCount} 个知识点</b>`;

  kbPendingList.innerHTML = pendingDocs.length ? pendingDocs.map((doc, i) => {
    const ext = (/\.json$/i.test(doc.title) ? 'json' : 'md');
    return `<div class="kb-file">
      <span class="kb-file-ico">${ext}</span>
      <span class="kb-file-main"><b>${esc(doc.title)}</b><small>${doc.nodes.length} 个知识点 · ${doc.edges.length} 条内部关联</small></span>
      <button type="button" data-pending="${i}">移除</button>
    </div>`;
  }).join('') : '<div class="kb-empty">还没有待解析的文件。拖入 Markdown / TXT / JSON，或直接粘贴文字。</div>';

  kbExistingList.innerHTML = kbDocs.length ? kbDocs.map((doc, i) => {
    return `<div class="kb-file">
      <span class="kb-file-ico">KB</span>
      <span class="kb-file-main"><b>${esc(doc.title)}</b><small>${doc.nodes.length} 个知识点 · ${new Date(doc.at).toLocaleDateString('zh-CN')}</small></span>
      <button type="button" data-doc="${i}">移除</button>
    </div>`;
  }).join('') : '<div class="kb-empty">还没有已保存的资料。导入后会写入本机浏览器，下次打开仍然在。</div>';

  kbCommitBtn.disabled = !pendingDocs.length;
  kbCommitBtn.querySelector('span').textContent = pendingDocs.length ? `导入 ${pendingCount} 个知识点` : '导入到星图';
  kbClearBtn.disabled = !kbDocs.length;
  document.getElementById('kbFootNote').textContent = savedCount
    ? `已保存 ${savedCount} 个知识点；导入内容只存在当前浏览器。`
    : '导入后会出现在「我的知识库」星群，可随时移除。';

  kbPendingList.querySelectorAll('[data-pending]').forEach(btn => {
    btn.addEventListener('click', () => {
      pendingDocs.splice(Number(btn.dataset.pending), 1);
      renderKbDialog();
    });
  });
  kbExistingList.querySelectorAll('[data-doc]').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.doc);
      if (!Number.isInteger(i) || !kbDocs[i]) return;
      kbDocs.splice(i, 1);
      applyKBDocsToGraph();
      saveKBStore();
      renderKbDialog();
      toast('已移除这份资料');
    });
  });
}

async function addKbFiles(fileList) {
  const files = Array.from(fileList || []);
  if (!files.length) return;
  let ok = 0;
  for (const file of files) {
    if (file.size > KB_MAX_BYTES) {
      toast(`${file.name} 超过 2 MB，已跳过`);
      continue;
    }
    try {
      const text = await file.text();
      pendingDocs.push(parseKnowledge(file.name, text));
      ok++;
    } catch (err) {
      toast(`${file.name} 解析失败：${err.message}`);
    }
  }
  renderKbDialog();
  if (ok) toast(`已解析 ${ok} 份资料，确认后导入星图`);
}

document.getElementById('kbBtn').addEventListener('click', openKbDialog);
document.getElementById('kbImportBtn').addEventListener('click', openKbDialog);
document.getElementById('kbManageBtn').addEventListener('click', openKbDialog);

kbFileInput.addEventListener('change', () => {
  addKbFiles(kbFileInput.files);
  kbFileInput.value = '';
});

['dragenter', 'dragover'].forEach(ev => {
  kbDrop.addEventListener(ev, e => {
    e.preventDefault();
    kbDrop.classList.add('drag');
  });
});
['dragleave', 'dragend', 'drop'].forEach(ev => {
  kbDrop.addEventListener(ev, e => {
    e.preventDefault();
    kbDrop.classList.remove('drag');
  });
});
kbDrop.addEventListener('drop', e => addKbFiles(e.dataTransfer.files));

document.getElementById('kbParsePaste').addEventListener('click', () => {
  const text = kbPaste.value.trim();
  if (!text) { toast('先粘贴一些文字'); kbPaste.focus(); return; }
  try {
    pendingDocs.push(parseKnowledge('粘贴笔记.md', text));
    kbPaste.value = '';
    renderKbDialog();
    toast('已解析粘贴内容');
  } catch (err) {
    toast('解析失败：' + err.message);
  }
});

kbCommitBtn.addEventListener('click', () => {
  if (!pendingDocs.length) return;
  try {
    const count = consumeKBDocs(pendingDocs.slice());
    pendingDocs = [];
    renderKbDialog();
    if (state.cluster) setCluster(null);
    if (state.selected) clearSelection();
    let cx = 0, cy = 0, cz = 0, cn = 0;
    NODES.filter(n => n.imported).forEach(n => {
      const p = LAYOUTS[state.mode] && LAYOUTS[state.mode][n.id];
      if (p) { cx += p.x; cy += p.y; cz += p.z; cn++; }
    });
    if (cn) {
      cx /= cn; cy /= cn; cz /= cn;
      state.targetYaw = Math.atan2(-cx, cz);
      state.targetPitch = clamp(Math.atan2(cy, Math.hypot(cx, cz)), -1.45, 1.45);
      state.focusing = true;
    }
    state.pauseUntil = performance.now() + 6000;
    toast(`已导入 ${count} 个知识点`);
    setTimeout(() => { if (kbDialog.open) kbDialog.close(); }, 700);
  } catch (err) {
    toast('导入失败：' + err.message);
  }
});

kbClearBtn.addEventListener('click', () => {
  if (!kbDocs.length) return;
  if (!window.confirm('清空全部已导入的知识库内容？这个操作不可撤销。')) return;
  kbDocs = [];
  applyKBDocsToGraph();
  saveKBStore();
  renderKbDialog();
  toast('已清空本地知识库');
});

/* 视图模式 */
document.querySelectorAll('[data-mode]').forEach(btn => {
  btn.addEventListener('click', () => setMode(btn.dataset.mode));
});
function setMode(mode) {
  if (!LAYOUTS[mode]) return;
  state.mode = mode;
  const sc = state.cluster === 'libs' ? satelliteCenter(mode) : [0, 0, 0];
  state.targetCamX = sc[0]; state.targetCamY = sc[1]; state.targetCamZ = sc[2];
  NODES.forEach(n => {
    const p = LAYOUTS[mode][n.id];
    if (!p) return;
    n.tx = p.x; n.ty = p.y; n.tz = p.z;
  });
  document.querySelectorAll('[data-mode]').forEach(b => {
    const on = b.dataset.mode === mode;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
  });
  if (state.selected) {
    const n = nodeById[state.selected];
    const p = LAYOUTS[mode][n.id];
    const fx = p.x - state.targetCamX, fy = p.y - state.targetCamY, fz = p.z - state.targetCamZ;
    state.targetYaw = Math.atan2(-fx, fz);
    state.targetPitch = clamp(Math.atan2(fy, Math.hypot(fx, fz)), -1.45, 1.45);
    state.focusing = true;
  } else {
    state.focusing = false;
  }
  if (state.cluster === 'libs') {
    state.targetYaw = 0; state.targetPitch = 0;
    state.zoomTarget = libraryZoom(mode);
    const zl = document.getElementById('zoomLabel'); if (zl) zl.textContent = Math.round(state.zoomTarget * 100) + '%';
    state.focusing = true;
    state.pauseUntil = performance.now() + 7000;
  }
  state.pauseUntil = Math.max(state.pauseUntil, performance.now() + 1200);
  needsRender = true;
  syncUrl();
}

function closeSidebar() {
  setSidebarOpen(false);
}

document.getElementById('zoomIn').addEventListener('click', () => {
  state.zoomTarget = clamp(state.zoomTarget * 1.18, 0.55, 2.4); updateZoomLabel(); needsRender = true;
});
document.getElementById('zoomOut').addEventListener('click', () => {
  state.zoomTarget = clamp(state.zoomTarget / 1.18, 0.55, 2.4); updateZoomLabel(); needsRender = true;
});
document.getElementById('autoBtn').addEventListener('click', e => {
  state.auto = !state.auto;
  e.currentTarget.classList.toggle('on', state.auto);
  e.currentTarget.setAttribute('aria-pressed', String(state.auto));
  needsRender = true;
});
document.getElementById('flowBtn').addEventListener('click', e => {
  state.flow = !state.flow;
  e.currentTarget.classList.toggle('on', state.flow);
  e.currentTarget.setAttribute('aria-pressed', String(state.flow));
  needsRender = true;
});
document.getElementById('labelBtn').addEventListener('click', e => {
  state.labels = !state.labels;
  e.currentTarget.classList.toggle('on', state.labels);
  e.currentTarget.setAttribute('aria-pressed', String(state.labels));
  needsRender = true;
});

/* 路线 / 全部知识点 */
function renderDialogs() {
  const routeHead = document.querySelector('#routeDialog .dlg-head .kicker span');
  if (routeHead) routeHead.textContent = `LEARNING ROUTE · ${PATHS.length} STAGES`;
  document.getElementById('routeStages').innerHTML = PATHS.map((stage, i) => {
    const done = stage.nodes.filter(id => learned.has(id)).length;
    const pct = Math.round(done / Math.max(1, stage.nodes.length) * 100);
    const first = stage.nodes.find(id => nodeById[id] && !learned.has(id)) || stage.nodes[0];
    const chips = stage.nodes.map(id => {
      const n = nodeById[id]; if (!n) return '';
      const cl = clusterById[n.c];
      return `<button class="chip ${learned.has(n.id) ? 'learned' : ''}" data-node="${n.id}"><i style="background:${cl.color};box-shadow:0 0 6px ${cl.color}"></i><span>${esc(n.name)}</span></button>`;
    }).join('');
    return `<div class="route-stage">
      <div class="route-no"><span>${pad2(i + 1)}</span></div>
      <div class="route-main">
        <div class="route-title"><span>${esc(stage.title)}</span><small><b>${done}</b> / ${stage.nodes.length} 已掌握</small></div>
        <div class="route-progress" aria-hidden="true"><i style="width:${pct}%"></i></div>
        <div class="route-desc">${esc(stage.hint)}</div>
        <div class="chips">${chips}</div>
        ${first ? `<button class="route-start" data-route-start="${first}">${done ? '继续' : '开始'}这条线</button>` : ''}
      </div>
    </div>`;
  }).join('');

  document.getElementById('allGroups').innerHTML = CLUSTERS.map(cl => {
    const members = NODES.filter(n => n.c === cl.id);
    return `<div class="all-group">
      <h3><i style="background:${cl.color};box-shadow:0 0 7px ${cl.color}"></i><span>${cl.name}</span><small>${members.length}</small></h3>
      <div class="chips">${members.map(n => `<button class="chip ${learned.has(n.id) ? 'learned' : ''}" data-node="${n.id}"><i style="background:${cl.color}"></i><span>${esc(n.name)}</span></button>`).join('')}</div>
    </div>`;
  }).join('');

  document.querySelectorAll('[data-node]').forEach(btn => {
    btn.addEventListener('click', () => {
      const n = nodeById[btn.dataset.node];
      const dlg = btn.closest('dialog');
      if (dlg) dlg.close();
      if (n) setTimeout(() => focusNode(n), 60);
    });
  });
  document.querySelectorAll('[data-route-start]').forEach(btn => {
    btn.addEventListener('click', () => {
      const n = nodeById[btn.dataset.routeStart];
      const dlg = btn.closest('dialog');
      if (dlg) dlg.close();
      if (n) setTimeout(() => focusNode(n), 60);
    });
  });
}

/* 导出 Markdown 学习清单 */
document.getElementById('exportBtn').addEventListener('click', () => {
  const lines = [];
  lines.push('# Python 知识星图 · 学习清单');
  lines.push('');
  lines.push('> 共 ' + NODES.length + ' 个知识点，' + edgeList.length + ' 条关联，' + Object.keys(SOURCES).length + ' 篇来源。');
  lines.push('> 生成时间：' + new Date().toLocaleString('zh-CN'));
  lines.push('');
  CLUSTERS.forEach(cl => {
    const members = NODES.filter(n => n.c === cl.id);
    lines.push('## ' + cl.name + '（' + members.length + '）');
    lines.push('');
    members.forEach(n => {
      lines.push('### ' + n.name + (n.en ? ' · ' + n.en : ''));
      lines.push('');
      lines.push('- 难度：' + (LEVEL_LABEL[n.level] || '进阶'));
      lines.push('- 状态：' + (learned.has(n.id) ? '已掌握' : '未掌握'));
      lines.push('- 关联：' + n.degree + ' 条');
      const vg = videoGuideFor(n);
      if (vg) lines.push('- 视频：[' + vg.featured.title + '](https://www.bilibili.com/video/' + vg.featured.id + ')');
      if (n.origin) lines.push('- 来源：' + n.origin);
      lines.push('');
      lines.push(n.desc);
      lines.push('');
      if (n.code) {
        lines.push('```python');
        lines.push(n.code);
        lines.push('```');
        lines.push('');
      }
      if (n.warn) {
        lines.push('> 易错点：' + n.warn);
        lines.push('');
      }
    });
  });
  lines.push('## 来源');
  lines.push('');
  Object.values(SOURCES).forEach(s => {
    lines.push('- [' + s.name + '](' + s.url + ') — ' + s.note);
  });
  const imported = NODES.filter(n => n.imported);
  if (imported.length) {
    lines.push('');
    lines.push('## 本地知识库');
    lines.push('');
    lines.push('> 以下内容来自本地导入，仅保存在当前浏览器。');
    lines.push('');
    imported.forEach(n => {
      lines.push('- ' + n.name + (n.origin ? '（' + n.origin + '）' : ''));
    });
  }
  const blob = new Blob([lines.join('\n')], {type:'text/markdown;charset=utf-8'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'Python知识星图-学习清单.md';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast('学习清单已导出');
});

/* 快捷键 */
document.addEventListener('keydown', e => {
  const tag = (e.target.tagName || '').toLowerCase();
  const typing = tag === 'input' || tag === 'textarea' || e.target.isContentEditable;
  const dialogOpen = !!document.querySelector('dialog[open]');
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
    return;
  }
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === '/' && !typing && !dialogOpen) {
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
    return;
  }
  if (e.key === 'Escape' && !dialogOpen) {
    hideNodePeek();
    if (!searchPop.hidden) hideSearchPop();
    else if (document.getElementById('sidebar').classList.contains('open')) setSidebarOpen(false);
    else if (detail.classList.contains('open')) clearSelection();
    return;
  }
  if (typing || dialogOpen) return;
  if (e.key === '1' || e.key === '2' || e.key === '3') {
    e.preventDefault();
    setMode(e.key === '1' ? 'galaxy' : e.key === '2' ? 'sphere' : 'layers');
  } else if (e.key === '0') {
    e.preventDefault();
    state.zoomTarget = 1;
    updateZoomLabel();
    needsRender = true;
  } else if (e.key.toLowerCase() === 'r') {
    e.preventDefault();
    openDialog('routeDialog');
  } else if (e.key.toLowerCase() === 'g') {
    e.preventDefault();
    clearSelection();
    setCluster(null);
    setMode('galaxy');
    state.zoomTarget = 1;
    updateZoomLabel();
    needsRender = true;
  } else if (e.key.toLowerCase() === 'x') {
    e.preventDefault();
    roamRandom();
  } else if (e.key.toLowerCase() === 'l' && state.selected) {
    e.preventDefault();
    toggleLearned(state.selected);
  } else if (e.key === '?') {
    e.preventDefault();
    openDialog('aboutDialog');
  }
});

/* 点击品牌回到总览 */
document.querySelector('.brand').addEventListener('click', e => {
  e.preventDefault();
  clearSelection();
  setCluster(null);
  setMode('galaxy');
  state.zoomTarget = 1;
  updateZoomLabel();
  needsRender = true;
  document.getElementById('main').focus({preventScroll:true});
});

/* 字体就绪后重算标签宽度 */
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => { NODES.forEach(n => { n._w = 0; }); });
}

/* ============================================================
   8. 启动
   ============================================================ */
function init() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    state.auto = false;
    state.flow = false;
    document.getElementById('autoBtn').classList.remove('on');
    document.getElementById('flowBtn').classList.remove('on');
    document.getElementById('autoBtn').setAttribute('aria-pressed', 'false');
    document.getElementById('flowBtn').setAttribute('aria-pressed', 'false');
  }
  buildSprites();
  resize();
  renderSidebar();
  renderStats();
  renderDialogs();
  renderKbDialog();
  restoreFromUrl();
  // 初始轻微缩放入场
  setTimeout(() => { state.zoomTarget = 1; updateZoomLabel(); needsRender = true; }, 350);
  requestAnimationFrame(tick);
}

let resizeQueued = false;
function scheduleResize() {
  if (resizeQueued) return;
  resizeQueued = true;
  requestAnimationFrame(() => { resizeQueued = false; resize(); });
}

if (window.ResizeObserver) {
  new ResizeObserver(scheduleResize).observe(stage);
} else {
  window.addEventListener('resize', scheduleResize);
}
window.addEventListener('resize', scheduleResize);
window.addEventListener('hashchange', () => { if (!urlSyncPaused) restoreFromUrl(); });
document.addEventListener('visibilitychange', () => { lastT = performance.now(); needsRender = true; });
init();
