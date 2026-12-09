// ATLAS v3.1 content extension.
// Keep new knowledge in a separate module so the original atlas data stays readable.

export const EXTRA_CLUSTERS = [
  {id:'typesys', name:'类型系统', en:'TYPE SYSTEM', color:'#a5b4fc', hint:'注解、协议、泛型与结构化子类型'},
  {id:'quality', name:'工具链与质量', en:'TOOLING & QUALITY', color:'#f472b6', hint:'依赖、静态检查、CI 与安全交付'}
];

export const EXTRA_SOURCES = {
  packaging: {name:'Python Packaging User Guide', note:'packaging.python.org · 打包与发布', url:'https://packaging.python.org/'},
  astral: {name:'Astral · Ruff / uv', note:'docs.astral.sh · 现代 Python 工具链', url:'https://docs.astral.sh/'},
  numpy: {name:'NumPy / SciPy Docs', note:'numpy.org · 数组与科学计算', url:'https://numpy.org/doc/'},
  pytorch: {name:'PyTorch Docs', note:'pytorch.org · 张量与深度学习', url:'https://pytorch.org/docs/'}
};

export const EXTRA_VIDEO_GUIDES = {
  typesys: ['BV1sW81zbEkD', 'BV1TR4y1V7NV', 'BV1Gu411Q7JV'],
  quality: ['BV1gxArztEjk', 'BV13WGHz8EEz', 'BV1V7411n7CM']
};

export const EXTRA_VIDEO_NODE = {
  fstring:'BV1KN4y1D7Aw',
  exceptiongroup:'BV1H4411o7j8',
  taskgroup:'BV1oa411b7c9',
  uv:'BV13WGHz8EEz',
  ruff:'BV1gxArztEjk',
  sqlite3:'BV1p2ZWBHEqQ'
};

export const EXTRA_NODES = [
  /* ---- 语法基础补充 ---- */
  {id:'walrus', name:'海象运算符', en:'Assignment Expression', c:'syntax', level:2, src:'doc',
   desc:':= 允许在表达式内部赋值，常用于“先计算、再判断”的场景，避免重复调用。它返回赋给名字的值，而不是创建新作用域。',
   code:String.raw`data = ["a", "bb", "ccc"]
if (n := len(data)) > 2:
    print(f"{n} items")

while (line := input("> ")) != "quit":
    print(line.upper())`,
   warn:':= 的可读性依赖上下文；在推导式或复杂布尔表达式里滥用会让代码难懂。'},
  {id:'fstring', name:'格式化字符串', en:'Formatted Strings', c:'syntax', level:1, src:'doc',
   desc:'f-string 用 {} 插入表达式，格式说明符控制宽度、精度、对齐和进制；3.14 起 t-string 进一步暴露模板片段，适合安全转义。',
   code:String.raw`name, score = "Ada", 92.5
print(f"{name:>6} {score:6.1f}")
print(f"{score=:.1f}")
print(f"{255:#06x}")`,
   warn:'格式说明符里的冒号与嵌套引号要分清；需要模板转义时不要手拼 HTML。'},

  /* ---- 数据结构补充 ---- */
  {id:'bytes', name:'字节与 bytearray', en:'Bytes & Bytearray', c:'data', level:2, src:'doc',
   desc:'bytes 是不可变字节序列，bytearray 可变；它们服务于编码、网络协议、文件头和二进制解析，和 str 的边界必须明确。',
   code:String.raw`raw = "知识".encode("utf-8")
print(raw, len(raw))
buf = bytearray(raw)
buf[0] ^= 0x20
print(bytes(buf).decode("utf-8", errors="replace"))`,
   warn:'str 与 bytes 不能直接拼接；解码要指定 encoding，二进制协议不要用文本模式读写。'},
  {id:'enum', name:'枚举', en:'Enums', c:'data', level:2, src:'doc',
   desc:'Enum 把一组命名常量变成类型，成员是单例；StrEnum / IntEnum 可兼容字符串或整数协议，适合状态机、权限和配置。',
   code:String.raw`from enum import Enum, StrEnum, auto

class Status(Enum):
    TODO = auto()
    DONE = auto()

class Role(StrEnum):
    ADMIN = "admin"
    USER = "user"

print(Status.DONE.name, Role.ADMIN == "admin")`,
   warn:'Enum 成员不能用值直接比较；需要序列化时明确用 .value，避免把内部名字写进 API。'},
  {id:'heap', name:'堆与二分', en:'Heap & Bisect', c:'data', level:2, src:'doc',
   desc:'heapq 维护最小堆，适合 Top-K、任务调度与合并有序流；bisect 在已排序序列上做 O(log n) 查找与插入。',
   code:String.raw`import heapq, bisect

tasks = []
heapq.heappush(tasks, (3, "write"))
heapq.heappush(tasks, (1, "test"))
print(heapq.heappop(tasks))

scores = [60, 70, 85, 90]
i = bisect.bisect_left(scores, 80)
print(i, scores[i])`,
   warn:'heapq 只有最小堆；最大堆通常存负数。bisect 要求序列已经有序。'},

  /* ---- 函数与迭代补充 ---- */
  {id:'functools', name:'functools 工具箱', en:'functools', c:'func', level:2, src:'doc',
   desc:'functools 提供 cache、lru_cache、partial、reduce、singledispatch 与 wraps；它把常见的函数式模式做成标准件。',
   code:String.raw`from functools import cache, partial, reduce

@cache
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

add = partial(lambda a, b: a + b, 10)
print(fib(30), add(5), reduce(lambda a, b: a * b, [1, 2, 3, 4]))`,
   warn:'cache 会持有参数与结果引用；长期运行的服务要评估内存上限与失效策略。'},

  /* ---- 面向对象补充 ---- */
  {id:'abc', name:'抽象基类与协议', en:'ABC & Protocols', c:'oop', level:2, src:'flb',
   desc:'ABC 用 abstractmethod 声明必须实现的接口；Protocol 用结构化子类型描述“只要长得像就能用”，二者分别适合名义与结构约束。',
   code:String.raw`from abc import ABC, abstractmethod
from typing import Protocol

class Repo(ABC):
    @abstractmethod
    def get(self, key: str) -> str: ...

class Reader(Protocol):
    def read(self) -> str: ...

def load(reader: Reader) -> str:
    return reader.read()`,
   warn:'ABC 在实例化时检查抽象方法；Protocol 主要服务于静态类型检查，运行时不会自动校验。'},
  {id:'slots', name:'__slots__', en:'Slots', c:'oop', level:3, src:'cpython',
   desc:'__slots__ 告诉实例只允许固定属性，省掉每实例的 __dict__，在高频创建的小对象上降低内存；dataclass(slots=True) 可自动生成。',
   code:String.raw`from dataclasses import dataclass

@dataclass(slots=True)
class Point:
    x: int
    y: int

p = Point(1, 2)
print(p)
try:
    p.z = 3
except AttributeError as exc:
    print("no z:", exc)`,
   warn:'slots 会限制动态属性；继承与多继承时槽位布局要谨慎，别为了省内存牺牲扩展性。'},

  /* ---- 异常与资源补充 ---- */
  {id:'exceptiongroup', name:'异常组与 except*', en:'Exception Groups', c:'error', level:3, src:'doc',
   desc:'ExceptionGroup 把多个并发失败打包成一个异常；except* 按类型匹配组内子异常，适合 TaskGroup、批量任务和聚合错误。',
   code:String.raw`try:
    raise ExceptionGroup("batch failed", [
        ValueError("bad id"),
        TypeError("bad type"),
    ])
except* ValueError as group:
    print("value errors:", len(group.exceptions))
except* TypeError as group:
    print("type errors:", len(group.exceptions))`,
   warn:'同一个 try 不能混用 except 与 except*；except* 处理的是子组，不要假设只会捕获一个异常。'},

  /* ---- 标准库补充 ---- */
  {id:'sqlite3', name:'sqlite3', en:'SQLite', c:'stdlib', level:2, src:'doc',
   desc:'sqlite3 是标准库内置的嵌入式数据库，适合本地工具、原型和小型服务；连接、游标、事务与参数绑定构成最小闭环。',
   code:String.raw`import sqlite3

with sqlite3.connect("app.db") as con:
    con.execute("create table if not exists user (id integer primary key, name text)")
    con.execute("insert into user(name) values (?)", ("Ada",))
    rows = con.execute("select id, name from user").fetchall()
print(rows)`,
   warn:'SQL 用 ? 参数绑定，不要拼字符串；with 连接只负责提交/回滚，不会自动关闭连接。'},
  {id:'csv', name:'CSV 与表格', en:'CSV', c:'stdlib', level:1, src:'doc',
   desc:'csv 模块处理分隔符、引号与换行，DictReader/DictWriter 让表头与记录对应；它是数据交换的通用最小格式。',
   code:String.raw`import csv

with open("scores.csv", newline="", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        print(row["name"], row["score"])

with open("out.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(["name", "score"])`,
   warn:'Windows 读写要加 newline=""；CSV 不保存类型，数字与日期读出来都是字符串。'},
  {id:'subprocess', name:'子进程', en:'Subprocess', c:'stdlib', level:2, src:'doc',
   desc:'subprocess 启动外部程序并控制标准输入输出；run 的列表参数避免 shell 解析，check=True 把非零退出码转成异常。',
   code:String.raw`import subprocess

result = subprocess.run(
    ["python", "--version"],
    capture_output=True, text=True, check=True,
)
print(result.stdout.strip())`,
   warn:'不要把用户输入拼进 shell=True；设置 timeout，处理非零退出码与编码差异。'},
  {id:'hashlib', name:'哈希与校验', en:'Hashing & Secrets', c:'stdlib', level:2, src:'doc',
   desc:'hashlib 提供 SHA-256 等摘要算法，用于文件校验、签名与去重；secrets 生成密码学安全的随机令牌，不要用 random 代替。',
   code:String.raw`import hashlib, secrets

digest = hashlib.sha256(b"hello").hexdigest()
token = secrets.token_urlsafe(32)
print(digest[:16], token)`,
   warn:'SHA-256 不适合直接存密码；密码用 scrypt/argon2/bcrypt，令牌比较用 compare_digest。'},

  /* ---- 进阶机制补充 ---- */
  {id:'modules', name:'模块与导入', en:'Modules & Imports', c:'internals', level:2, src:'doc',
   desc:'import 会执行模块顶层代码并缓存到 sys.modules；包用 __init__.py 组织命名空间，相对导入依赖包上下文。',
   code:String.raw`import sys
from importlib import import_module

json_mod = import_module("json")
print(json_mod.__name__)
print("json" in sys.modules)

# package/
#   __init__.py
#   services/user.py
# from .services import user`,
   warn:'循环导入通常暴露了模块职责耦合；避免 from module import *，它会污染命名空间。'},
  {id:'bytecode', name:'字节码与反汇编', en:'Bytecode', c:'internals', level:3, src:'cpython',
   desc:'Python 先编译为字节码，再由解释器执行；dis 可以查看指令序列，帮助理解闭包、循环和异常处理的真实开销。',
   code:String.raw`import dis

def add(a, b):
    return a + b

dis.dis(add)
print(add.__code__.co_code[:8])`,
   warn:'字节码是 CPython 实现细节，不同版本会变化；不要依赖具体指令做业务逻辑。'},

  /* ---- 并发与性能补充 ---- */
  {id:'taskgroup', name:'TaskGroup', en:'Structured Concurrency', c:'concurrency', level:3, src:'doc',
   desc:'asyncio.TaskGroup 提供结构化并发：块结束时等待全部任务，任一任务失败会取消同组其他任务，并把错误聚合为异常组。',
   code:String.raw`import asyncio

async def fetch(name, delay):
    await asyncio.sleep(delay)
    return name

async def main():
    async with asyncio.TaskGroup() as tg:
        a = tg.create_task(fetch("a", 0.2))
        b = tg.create_task(fetch("b", 0.1))
    print(a.result(), b.result())

asyncio.run(main())`,
   warn:'TaskGroup 会取消兄弟任务；需要“部分失败也继续”时显式捕获异常或改用 gather(return_exceptions=True)。'},
  {id:'queue', name:'队列与背压', en:'Queues & Backpressure', c:'concurrency', level:2, src:'doc',
   desc:'队列解耦生产者与消费者；有界队列能形成背压，防止内存被无限任务撑爆。线程用 queue.Queue，协程用 asyncio.Queue。',
   code:String.raw`import asyncio

async def main():
    q = asyncio.Queue(maxsize=2)
    await q.put("job-1")
    await q.put("job-2")
    # await q.put("job-3")  # 队列满时会等待消费者
    print(await q.get())

asyncio.run(main())`,
   warn:'不要在协程里调用阻塞的 queue.Queue；有界队列的 put 可能永久等待，设置超时或取消。'},

  /* ---- 类型系统 ---- */
  {id:'protocol', name:'Protocol 与结构化子类型', en:'Structural Typing', c:'typesys', level:3, src:'pep484',
   desc:'Protocol 用方法签名描述能力，不要求继承；只要对象形状匹配就能通过类型检查，适合解耦第三方对象与测试替身。',
   code:String.raw`from typing import Protocol

class Reader(Protocol):
    def read(self) -> str: ...

class FileReader:
    def read(self) -> str:
        return "data"

def load(reader: Reader) -> str:
    return reader.read()

print(load(FileReader()))`,
   warn:'Protocol 默认不做运行时校验；需要运行时检查时加 @runtime_checkable，但它只检查方法存在。'},
  {id:'generic', name:'泛型与 TypeVar', en:'Generics', c:'typesys', level:3, src:'pep484',
   desc:'泛型让容器与函数在保持类型信息的同时复用逻辑；3.12 起可用 PEP 695 的 type 参数语法，减少 TypeVar 样板。',
   code:String.raw`def first[T](items: list[T]) -> T:
    return items[0]

print(first([1, 2, 3]))
print(first(["a", "b"]))

type Pair[T] = tuple[T, T]
pair: Pair[int] = (1, 2)`,
   warn:'泛型主要服务于静态检查；运行时 list[int] 仍是 list，别依赖它做业务分支。'},
  {id:'typeddict', name:'TypedDict', en:'TypedDict', c:'typesys', level:2, src:'pep484',
   desc:'TypedDict 描述字典的键与值类型，适合 JSON、配置和 API 负载；NotRequired / Required 精确表达可选字段。',
   code:String.raw`from typing import TypedDict, NotRequired

class User(TypedDict):
    name: str
    age: NotRequired[int]
    tags: list[str]

user: User = {"name": "Ada", "tags": ["py"]}
print(user["name"])`,
   warn:'TypedDict 运行时仍是普通 dict，不会校验数据；外部输入用 Pydantic 或手写校验。'},
  {id:'annotations', name:'注解与延迟求值', en:'Annotations', c:'typesys', level:2, src:'pep484',
   desc:'函数注解在定义时求值并存入 __annotations__；from __future__ import annotations 把注解延迟为字符串，减少前向引用与导入开销。',
   code:String.raw`from __future__ import annotations

class Node:
    def connect(self, other: Node) -> Node:
        return other

print(Node.connect.__annotations__)`,
   warn:'延迟注解会影响运行时读取 __annotations__ 的库；需要类型对象时用 get_type_hints() 解析。'},
  {id:'literal', name:'Literal 与 Final', en:'Literal & Final', c:'typesys', level:2, src:'pep484',
   desc:'Literal 把参数限定为若干字面量，Final 声明不可重新绑定；它们把协议约束写进类型检查器，而不是运行时。',
   code:String.raw`from typing import Literal, Final

Mode = Literal["r", "w", "a"]
MAX_RETRY: Final = 3

def open_file(path: str, mode: Mode = "r") -> str:
    return f"{path}:{mode}"`,
   warn:'Literal 不是运行时枚举校验；外部输入仍需显式检查，Final 也不会阻止运行时赋值。'},
  {id:'overload', name:'重载签名', en:'Overloads', c:'typesys', level:3, src:'pep484',
   desc:'@overload 为同一个实现声明多个输入输出签名，让类型检查器按参数选择返回类型；运行时只保留最后一个实现。',
   code:String.raw`from typing import overload

@overload
def parse(value: str) -> str: ...
@overload
def parse(value: bytes) -> bytes: ...

def parse(value):
    return value`,
   warn:'overload 只影响静态检查，运行时不会分派；实现函数要自己处理所有分支。'},

  /* ---- 工具链与质量 ---- */
  {id:'uv', name:'uv 与依赖管理', en:'uv', c:'quality', level:2, src:'astral',
   desc:'uv 用 Rust 实现解析、安装与虚拟环境管理，速度很快；pyproject.toml + uv.lock 让本地与 CI 使用同一套依赖。',
   code:String.raw`uv init demo
cd demo
uv add httpx
uv run python app.py
uv lock
uv sync --frozen`,
   warn:'团队要统一工具与锁文件；不要把 .venv 提交到仓库，CI 用 --frozen 保证可复现。'},
  {id:'ruff', name:'Ruff 与静态检查', en:'Ruff', c:'quality', level:2, src:'astral',
   desc:'Ruff 把 lint 与格式化合并到一个高性能工具，支持 pyflakes、pycodestyle、isort 等规则；配置写在 pyproject.toml。',
   code:String.raw`ruff check .
ruff check . --fix
ruff format .
ruff format --check .`,
   warn:'自动修复后要 review diff；规则集要在团队内固定，避免不同编辑器各跑一套。'},
  {id:'ci', name:'CI / CD', en:'Continuous Integration', c:'quality', level:2, src:'doc',
   desc:'CI 在每次提交上自动安装依赖、跑 lint、类型检查与测试；把构建、测试、发布串成可重复的流水线，减少“本地能跑”。',
   code:String.raw`# .github/workflows/ci.yml
name: ci
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: {python-version: "3.15"}
      - run: pip install -e ".[dev]"
      - run: pytest -q`,
   warn:'锁定 Action 与依赖版本；密钥放 Secrets，别把 token 打进日志。'},
  {id:'security', name:'安全与密钥', en:'Security', c:'quality', level:2, src:'doc',
   desc:'安全从边界开始：校验外部输入、参数化 SQL、最小权限、密钥只放环境变量或密钥管理；日志与错误页不能泄露敏感信息。',
   code:String.raw`import os, secrets

api_key = os.environ["API_KEY"]       # 不写死在代码里
token = secrets.token_urlsafe(32)

if secrets.compare_digest(token, expected):
    print("ok")`,
   warn:'不要用 eval/exec 处理用户输入；密码用专用哈希；依赖要定期审计漏洞。'},
  {id:'precommit', name:'pre-commit', en:'Git Hooks', c:'quality', level:2, src:'astral',
   desc:'pre-commit 在提交前自动运行格式化、lint、类型检查与密钥扫描；把质量门禁前移，避免坏提交进入 CI。',
   code:String.raw`# .pre-commit-config.yaml
repos:
  - repo: https://github.com/astral-sh/ruff-pre-commit
    rev: v0.12.0
    hooks:
      - id: ruff
      - id: ruff-format

pre-commit install
pre-commit run --all-files`,
   warn:'钩子只检查已暂存文件；紧急提交不要习惯性 --no-verify，规则要能在 CI 复现。'},

  /* ---- 库星系补充：数据与科学计算 ---- */
  {id:'scipy', name:'SciPy', en:'Scientific Computing', c:'libs', level:3, src:'numpy',
   desc:'SciPy 在 NumPy 数组之上提供优化、积分、插值、信号、统计与稀疏矩阵；做科学计算时先找现成算法，不要手写数值方法。',
   code:String.raw`from scipy.optimize import minimize

result = minimize(lambda x: (x[0] - 3) ** 2, [0])
print(result.x, result.success)`,
   warn:'数值算法要关注收敛、初值与数值稳定性；生产结果要写测试和边界检查。'},
  {id:'seaborn', name:'Seaborn', en:'Statistical Plots', c:'libs', level:2, src:'pypi',
   desc:'Seaborn 在 Matplotlib 之上提供统计图形与 DataFrame 集成，默认配色和分布图更适合探索性分析。',
   code:String.raw`import seaborn as sns
import pandas as pd

df = pd.DataFrame({"group": ["a", "a", "b"], "score": [80, 90, 70]})
sns.boxplot(data=df, x="group", y="score")`,
   warn:'统计图要标注样本量与不确定性；不要把相关关系直接解释成因果。'},
  {id:'plotly', name:'Plotly', en:'Interactive Charts', c:'libs', level:2, src:'pypi',
   desc:'Plotly 生成可缩放、可悬浮的交互图表，适合仪表盘与网页展示；plotly.express 用一行代码完成常见图形。',
   code:String.raw`import plotly.express as px

fig = px.scatter(x=[1, 2, 3], y=[1, 4, 9], labels={"x": "x", "y": "y"})
fig.show()`,
   warn:'交互图会增加页面体积；服务端渲染或大数据量时考虑降采样与静态导出。'},
  {id:'pyarrow', name:'PyArrow', en:'Columnar Data', c:'libs', level:3, src:'pypi',
   desc:'PyArrow 用 Apache Arrow 列式内存格式连接 Pandas、Polars、Parquet 与数据库；零拷贝与列式存储适合大数据流水线。',
   code:String.raw`import pyarrow as pa

table = pa.table({"x": [1, 2, 3], "y": ["a", "b", "c"]})
print(table.schema)
print(table.to_pydict())`,
   warn:'Arrow 类型系统与 Python 类型不完全一一对应；跨系统交换时先对齐 schema。'},

  /* ---- 库星系补充：Web / API / 数据库 ---- */
  {id:'flask', name:'Flask', en:'Micro Web Framework', c:'libs', level:1, src:'pypi',
   desc:'Flask 是轻量 WSGI 框架，路由、请求与模板都很直接；适合小型服务、内部工具和需要自由组合组件的项目。',
   code:String.raw`from flask import Flask, jsonify

app = Flask(__name__)

@app.get("/health")
def health():
    return jsonify(ok=True)`,
   warn:'Flask 默认同步 WSGI；高并发 IO 场景评估 ASGI 方案，生产用 gunicorn/uwsgi 托管。'},
  {id:'starlette', name:'Starlette', en:'ASGI Toolkit', c:'libs', level:3, src:'pypi',
   desc:'Starlette 是轻量 ASGI 框架与工具集，提供路由、WebSocket、后台任务和测试客户端；FastAPI 建立在它之上。',
   code:String.raw`from starlette.applications import Starlette
from starlette.responses import JSONResponse
from starlette.routing import Route

async def health(request):
    return JSONResponse({"ok": True})

app = Starlette(routes=[Route("/health", health)])`,
   warn:'ASGI 应用里不要执行阻塞调用；中间件顺序会影响异常与响应处理。'},
  {id:'jinja2', name:'Jinja2', en:'Templates', c:'libs', level:2, src:'pypi',
   desc:'Jinja2 用模板把数据渲染成 HTML，支持继承、宏与自动转义；Flask、Django 模板思想相近但语法不同。',
   code:String.raw`from jinja2 import Environment, BaseLoader

env = Environment(loader=BaseLoader(), autoescape=True)
tpl = env.from_string("<h1>{{ title }}</h1>")
print(tpl.render(title="Hello"))`,
   warn:'渲染用户内容必须开启 autoescape；不要把模板字符串交给不可信输入执行。'},
  {id:'aiohttp', name:'AIOHTTP', en:'Async HTTP', c:'libs', level:3, src:'pypi',
   desc:'AIOHTTP 同时提供异步 HTTP 客户端与服务端，适合大量并发请求、WebSocket 和流式响应；ClientSession 负责连接池。',
   code:String.raw`import aiohttp, asyncio

async def main():
    async with aiohttp.ClientSession() as session:
        async with session.get("https://example.com", timeout=5) as r:
            print(r.status, len(await r.text()))

asyncio.run(main())`,
   warn:'一个事件循环复用一个 ClientSession；不要在每次请求里新建 session 或跨循环共享。'},
  {id:'redis', name:'Redis', en:'In-memory Store', c:'libs', level:2, src:'pypi',
   desc:'Redis 提供缓存、计数器、队列与分布式锁等数据结构；常与 Web 服务组合，缓解数据库压力与共享会话。',
   code:String.raw`import redis

r = redis.Redis(host="localhost", port=6379, decode_responses=True)
r.set("visits", 1, ex=60)
print(r.incr("visits"))
print(r.get("visits"))`,
   warn:'缓存要设置过期与降级策略；分布式锁要处理超时、续期与误删。'},
  {id:'alembic', name:'Alembic', en:'DB Migrations', c:'libs', level:2, src:'pypi',
   desc:'Alembic 为 SQLAlchemy 管理数据库迁移：版本脚本可审查、可回滚，让 schema 变更进入代码评审与 CI。',
   code:String.raw`alembic init migrations
alembic revision --autogenerate -m "add user table"
alembic upgrade head
alembic downgrade -1`,
   warn:'自动生成的迁移必须人工审查；生产回滚要先备份并验证数据兼容性。'},

  /* ---- 库星系补充：CLI / 测试 / 工程工具 ---- */
  {id:'click', name:'Click', en:'Command Line Interfaces', c:'libs', level:2, src:'pypi',
   desc:'Click 用装饰器构建命令行参数、子命令与帮助文本，适合把脚本做成可交付 CLI；Typer 在它之上增加类型驱动。',
   code:String.raw`import click

@click.command()
@click.option("--count", default=1, help="重复次数")
def hello(count):
    for _ in range(count):
        click.echo("hello")

if __name__ == "__main__":
    hello()`,
   warn:'CLI 参数要校验类型与范围；退出码和错误信息是自动化脚本的接口。'},
  {id:'typer', name:'Typer', en:'Typed CLI', c:'libs', level:2, src:'pypi',
   desc:'Typer 用类型注解生成 CLI 参数、帮助与自动补全，底层基于 Click；适合现代 Python 工具与内部脚本。',
   code:String.raw`import typer

app = typer.Typer()

@app.command()
def hello(name: str, count: int = 1):
    for _ in range(count):
        typer.echo(f"hello {name}")

if __name__ == "__main__":
    app()`,
   warn:'类型注解不是运行时校验的全部；复杂参数仍需显式验证与友好报错。'},
  {id:'hypothesis', name:'Hypothesis', en:'Property Testing', c:'libs', level:3, src:'pypi',
   desc:'Hypothesis 自动生成输入并寻找反例，适合测试解析器、序列化与边界条件；失败样例会自动最小化。',
   code:String.raw`from hypothesis import given, strategies as st

@given(st.lists(st.integers()))
def test_reverse_twice(xs):
    assert list(reversed(list(reversed(xs)))) == xs`,
   warn:'属性测试不能替代示例测试；为复杂业务定义清晰的生成策略与不变量。'},
  {id:'poetry', name:'Poetry', en:'Packaging & Dependencies', c:'libs', level:2, src:'packaging',
   desc:'Poetry 管理依赖、虚拟环境与打包发布，pyproject.toml 与 poetry.lock 提供可复现构建；适合库与应用的完整生命周期。',
   code:String.raw`poetry new demo
cd demo
poetry add httpx
poetry install
poetry build
poetry publish --build`,
   warn:'锁文件要提交；发布前检查包内容与版本号，避免把测试和缓存打进 wheel。'},
  {id:'black', name:'Black', en:'Code Formatter', c:'libs', level:1, src:'pypi',
   desc:'Black 以固定风格格式化 Python 代码，减少风格争论；与 Ruff、pre-commit、CI 组合可保持团队一致。',
   code:String.raw`black .
black --check .
black --diff app.py`,
   warn:'格式化会产生大 diff，最好单独提交；与 Ruff format 二选一，别同时跑两套规则。'},
  {id:'mypy', name:'mypy', en:'Static Type Checker', c:'libs', level:3, src:'pypi',
   desc:'mypy 在运行前检查类型注解，发现参数、返回值与协议不匹配；渐进式类型让大型代码库可以逐步收紧。',
   code:String.raw`def greet(name: str) -> str:
    return "hello " + name

greet(42)  # mypy: Argument 1 has incompatible type "int"`,
   warn:'mypy 通过不代表运行时安全；第三方库缺少 stubs 时用 ignore 或补类型声明。'},

  /* ---- 库星系补充：AI / 抓取 ---- */
  {id:'torch', name:'PyTorch', en:'Deep Learning', c:'libs', level:3, src:'pytorch',
   desc:'PyTorch 以张量、自动微分和动态计算图为核心，适合深度学习研究与生产；nn.Module、DataLoader、optimizer 构成训练闭环。',
   code:String.raw`import torch

x = torch.tensor([1.0, 2.0, 3.0], requires_grad=True)
loss = (x ** 2).sum()
loss.backward()
print(x.grad)`,
   warn:'训练/推理设备与 dtype 要一致；先做小规模过拟合测试，再扩展数据与模型。'},
  {id:'transformers', name:'Transformers', en:'Pretrained Models', c:'libs', level:3, src:'pypi',
   desc:'Hugging Face Transformers 统一加载预训练模型与分词器，覆盖文本、视觉与多模态；pipeline 适合快速验证。',
   code:String.raw`from transformers import pipeline

classifier = pipeline("sentiment-analysis")
print(classifier("Python makes data work."))`,
   warn:'模型下载与推理有资源成本；生产要固定模型版本、评估延迟与许可。'},
  {id:'beautifulsoup', name:'Beautiful Soup', en:'HTML Parsing', c:'libs', level:2, src:'pypi',
   desc:'Beautiful Soup 把 HTML/XML 解析成可遍历树，适合抓取静态页面、清洗富文本与提取结构化字段。',
   code:String.raw`from bs4 import BeautifulSoup

html = "<ul><li>Python</li><li>SQL</li></ul>"
soup = BeautifulSoup(html, "html.parser")
print([li.get_text() for li in soup.select("li")])`,
   warn:'尊重 robots.txt 与站点条款；动态渲染页面用浏览器自动化，别只靠解析 HTML。'}
];

export const EXTRA_EDGES = [
  ['walrus','control','rel'],['walrus','comp','rel'],['fstring','str','next'],
  ['bytes','enc','rel'],['bytes','str','rel'],['enum','types','pre'],['enum','dataclass','rel'],
  ['heap','list','pre'],['heap','sort','rel'],
  ['functools','fp','pre'],['functools','deco','rel'],['functools','cache','rel'],
  ['abc','class','pre'],['abc','inherit','rel'],['slots','class','pre'],['slots','dataclass','rel'],
  ['exceptiongroup','try','pre'],['exceptiongroup','async','rel'],
  ['sqlite3','with','rel'],['sqlite3','json','rel'],['csv','file','rel'],
  ['subprocess','ossys','rel'],['hashlib','enc','rel'],
  ['modules','pkg','pre'],['bytecode','meta','rel'],['bytecode','prof','rel'],
  ['taskgroup','async','pre'],['taskgroup','exceptiongroup','rel'],
  ['queue','thread','rel'],['queue','async','rel'],
  ['protocol','typing','pre'],['generic','typing','pre'],['typeddict','typing','pre'],
  ['annotations','typing','pre'],['annotations','def','rel'],['literal','typing','pre'],
  ['literal','annotations','rel'],['overload','typing','pre'],['overload','generic','rel'],
  ['protocol','abc','rel'],['generic','protocol','rel'],['typeddict','dataclass','rel'],
  ['uv','venv','pre'],['uv','pkg','rel'],['ruff','pep8','pre'],['ruff','typing','rel'],
  ['ci','pytest','rel'],['ci','uv','rel'],['security','hashlib','rel'],['security','ossys','rel'],
  ['security','log','rel'],['precommit','ruff','pre'],['precommit','ci','rel'],

  ['scipy','numpy','pre'],['scipy','sklearn','rel'],
  ['seaborn','matplotlib','pre'],['seaborn','pandas','rel'],
  ['plotly','pandas','rel'],['plotly','matplotlib','rel'],
  ['pyarrow','pandas','rel'],['pyarrow','polars','rel'],
  ['flask','jinja2','rel'],['flask','django','rel'],['flask','fastapi','rel'],
  ['starlette','fastapi','pre'],['starlette','httpx','rel'],
  ['jinja2','django','rel'],['aiohttp','httpx','rel'],['aiohttp','async','rel'],
  ['redis','sqlalchemy','rel'],['alembic','sqlalchemy','pre'],
  ['click','arg','pre'],['typer','click','pre'],['typer','typing','rel'],
  ['hypothesis','pytest','pre'],['poetry','pkg','rel'],['poetry','uv','rel'],
  ['black','ruff','rel'],['mypy','typing','pre'],['mypy','ruff','rel'],
  ['torch','numpy','pre'],['torch','sklearn','rel'],['transformers','torch','pre'],
  ['transformers','numpy','rel'],['beautifulsoup','requests','rel'],['beautifulsoup','re','rel']
];

export const EXTRA_PATHS = [
  {title:'语法底座', hint:'名字、类型、表达式与流程控制，先写出能跑的脚本。',
   nodes:['var','types','operators','str','fstring','control','loop','comp','unpack','walrus']},
  {title:'数据组织', hint:'列表、字典、集合、切片与排序，选择能表达数据的结构。',
   nodes:['list','tuple','dict','set','slice','sort','copy','bytes','enum','heap']},
  {title:'函数与迭代', hint:'封装逻辑，理解作用域，再用迭代器与生成器处理数据流。',
   nodes:['def','args','scope','fp','functools','iter','gen','deco','recur']},
  {title:'对象与类型', hint:'用类描述状态与行为，再用抽象基类、协议、泛型与注解表达约束。',
   nodes:['class','inherit','dunder','prop','dataclass','clsmethod','abc','slots','protocol','generic','typeddict','annotations','literal','overload']},
  {title:'可靠性与工具箱', hint:'异常组、资源管理与标准库，让脚本开始像程序。',
   nodes:['try','exc','exceptiongroup','with','file','pathlib','collections','itertools','json','re','datetime','ossys','arg','csv','sqlite3','subprocess','hashlib']},
  {title:'进阶机制', hint:'模块、描述符、元类与字节码，理解 Python 运行时如何工作。',
   nodes:['desc','meta','dyn','mem','enc','modules','bytecode']},
  {title:'并发与性能', hint:'线程、进程、协程与结构化并发，按任务类型选择模型。',
   nodes:['gil','thread','proc','async','taskgroup','queue','cache','prof']},
  {title:'工程化', hint:'环境、测试、类型与日志，把代码交付给别人。',
   nodes:['venv','pkg','pytest','pep8','typing','log']},
  {title:'工具链与质量', hint:'依赖、格式化、静态检查、提交钩子、CI 与安全，让交付可重复。',
   nodes:['uv','ruff','precommit','ci','security']},
  {title:'数据与 AI', hint:'从数组、表格到统计图、深度学习与预训练模型。',
   nodes:['numpy','pandas','polars','pyarrow','scipy','matplotlib','seaborn','plotly','sklearn','torch','transformers']},
  {title:'Web / API / 数据库', hint:'同步与异步 Web、模板、ORM、迁移与缓存。',
   nodes:['requests','httpx','aiohttp','fastapi','starlette','flask','django','jinja2','sqlalchemy','alembic','redis','pydantic']},
  {title:'CLI 与工程库', hint:'命令行、终端输出、格式化、类型检查与属性测试。',
   nodes:['rich','click','typer','poetry','black','mypy','hypothesis','beautifulsoup']}
];
