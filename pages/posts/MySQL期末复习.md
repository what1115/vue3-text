---
title: MySQL期末复习
date: 2026-12-22
updated: 2026-12-22
categories:
  - 学习
tags:
  - MySQL
---

# MySQL期末复习

本文整理 MySQL 期末复习核心知识点：**创建表、添加数据、修改表、查询、视图、索引、存储过程和权限**。内容以常用语法 + 示例 + 易错点为主，适合考前复习。

---

## 1. 创建表

### 1.1 数据库基本操作（建表前常用）

```sql
-- 查看所有数据库
SHOW DATABASES;

-- 创建数据库（推荐指定字符集）
CREATE DATABASE IF NOT EXISTS school DEFAULT CHARSET utf8mb4;

-- 查看建库语句
SHOW CREATE DATABASE school;

-- 使用数据库
USE school;

-- 查看当前数据库
SELECT DATABASE();

-- 删除数据库（谨慎）
DROP DATABASE IF EXISTS school;
```

### 1.2 创建表语法

```sql
CREATE TABLE 表名 (
  字段名1 数据类型 [约束] [COMMENT '注释'],
  字段名2 数据类型 [约束] [COMMENT '注释'],
  ...
  [表级约束]
) [ENGINE=InnoDB] [DEFAULT CHARSET=utf8mb4] [COMMENT='表注释'];
```

### 1.3 常见数据类型

| 类型分类 | 常见类型 | 说明 |
|---|---|---|
| 整型 | `TINYINT` / `INT` / `BIGINT` | 整数，`INT` 最常用 |
| 小数 | `FLOAT` / `DOUBLE` / `DECIMAL(M,D)` | 金额/精确小数优先用 `DECIMAL` |
| 字符串 | `CHAR(n)` / `VARCHAR(n)` | `CHAR` 定长，`VARCHAR` 变长 |
| 文本 | `TEXT` / `LONGTEXT` | 长文本 |
| 日期时间 | `DATE` / `TIME` / `DATETIME` / `TIMESTAMP` | `DATETIME` 常用 |
| 布尔 | `BOOLEAN` | 本质是 `TINYINT(1)` |

> 选择建议：姓名用 `VARCHAR`，性别可用 `CHAR(1)`，金额用 `DECIMAL`，时间用 `DATETIME`。

### 1.4 约束（重点）

| 约束 | 关键字 | 作用 |
|---|---|---|
| 主键约束 | `PRIMARY KEY` | 唯一标识一行，非空且唯一 |
| 非空约束 | `NOT NULL` | 不能为 NULL |
| 唯一约束 | `UNIQUE` | 值不能重复（NULL 的处理需注意） |
| 默认约束 | `DEFAULT` | 未赋值时使用默认值 |
| 检查约束 | `CHECK` | 限制取值范围（MySQL 8.0 支持并生效） |
| 外键约束 | `FOREIGN KEY` | 保证表间引用完整性 |
| 自增 | `AUTO_INCREMENT` | 自动增长，通常配合主键 |

### 1.5 建表示例

```sql
-- 班级表（主表）
CREATE TABLE class (
  id INT PRIMARY KEY AUTO_INCREMENT COMMENT '班级ID',
  class_name VARCHAR(50) NOT NULL UNIQUE COMMENT '班级名称'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='班级表';

-- 学生表（从表）
CREATE TABLE student (
  id INT PRIMARY KEY AUTO_INCREMENT COMMENT '学号',
  name VARCHAR(50) NOT NULL COMMENT '姓名',
  gender CHAR(1) DEFAULT '男' COMMENT '性别',
  age TINYINT UNSIGNED COMMENT '年龄',
  class_id INT COMMENT '班级ID',
  score DECIMAL(5,2) DEFAULT 0.00 COMMENT '成绩',
  email VARCHAR(100) UNIQUE COMMENT '邮箱',
  create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  CONSTRAINT chk_age CHECK (age BETWEEN 0 AND 120),
  CONSTRAINT fk_student_class FOREIGN KEY (class_id) REFERENCES class(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='学生表';
```

### 1.6 外键说明（易考）

```sql
-- 外键语法
FOREIGN KEY (从表字段) REFERENCES 主表(主表字段)
  [ON DELETE CASCADE | RESTRICT | SET NULL]
  [ON UPDATE CASCADE | RESTRICT | SET NULL]
```

- `RESTRICT`（默认常见）：有引用时禁止删除/更新主表记录
- `CASCADE`：主表变化时，从表自动级联删除/更新
- `SET NULL`：主表删除/更新后，从表外键字段置为 NULL（字段必须允许 NULL）

### 1.7 复制表结构/数据

```sql
-- 只复制表结构（不复制数据，约束/索引可能不完整）
CREATE TABLE student_copy LIKE student;

-- 复制结构+数据（常用于备份/测试）
CREATE TABLE student_backup AS SELECT * FROM student;

-- 只复制部分数据
CREATE TABLE student_top AS
SELECT id, name, score FROM student WHERE score >= 90;
```

### 1.8 查看/删除表

```sql
-- 查看当前库所有表
SHOW TABLES;

-- 查看表结构
DESC student;
SHOW COLUMNS FROM student;

-- 查看建表语句
SHOW CREATE TABLE student;

-- 删除表
DROP TABLE IF EXISTS student_backup;
```

---

## 2. 添加数据

### 2.1 INSERT 基本语法

```sql
-- 1）指定列插入（推荐）
INSERT INTO 表名 (列1, 列2, ...) VALUES (值1, 值2, ...);

-- 2）按表中列顺序插入（必须给全列，且顺序一致）
INSERT INTO 表名 VALUES (值1, 值2, ...);

-- 3）一次插入多行（效率更高）
INSERT INTO 表名 (列1, 列2, ...) VALUES
(值1, 值2, ...),
(值1, 值2, ...),
(值1, 值2, ...);
```

### 2.2 示例

```sql
-- 先插入班级表（主表）
INSERT INTO class (id, class_name) VALUES
(1, '软件1班'),
(2, '软件2班');

-- 插入学生数据
INSERT INTO student (name, gender, age, class_id, score, email)
VALUES ('张三', '男', 20, 1, 88.50, 'zs@example.com');

-- 批量插入
INSERT INTO student (name, gender, age, class_id, score, email) VALUES
('李四', '女', 19, 1, 92.00, 'ls@example.com'),
('王五', '男', 21, 2, 76.50, 'ww@example.com'),
('赵六', '女', 20, 2, 95.00, 'zl@example.com'),
('孙七', '男', 22, 1, 60.00, 'sq@example.com');
```

### 2.3 插入注意事项

- 字符串和日期要加引号：`'张三'`、`'2026-12-22'`
- 字段顺序和值顺序必须一一对应
- `NOT NULL` 字段必须给值（除非有默认值/自增）
- 主键/唯一键不能重复
- 外键字段的值必须在主表中存在（或为 NULL，若允许）
- 自增主键可省略，或写 `NULL`

```sql
-- 自增主键写 NULL 也可以
INSERT INTO student (id, name, age, class_id, score)
VALUES (NULL, '钱八', 20, 2, 83.00);
```

### 2.4 将查询结果插入表（INSERT ... SELECT）

```sql
-- 把查询结果插入到另一张表
INSERT INTO student_backup (id, name, gender, age, class_id, score, email, create_time)
SELECT id, name, gender, age, class_id, score, email, create_time
FROM student
WHERE score >= 90;
```

---

## 3. 修改表

这部分通常包含两类：**修改表结构（ALTER TABLE）** 和 **修改表数据（UPDATE/DELETE）**。

### 3.1 修改表结构（ALTER TABLE）

#### （1）添加字段

```sql
-- 添加单列
ALTER TABLE student ADD phone VARCHAR(20) COMMENT '手机号';

-- 添加列并指定位置
ALTER TABLE student ADD birthday DATE AFTER age;   -- 放到 age 后面
ALTER TABLE student ADD id_card VARCHAR(18) FIRST; -- 放到第一列
```

#### （2）修改字段类型/约束（MODIFY）

```sql
-- 修改字段类型（不改字段名）
ALTER TABLE student MODIFY phone VARCHAR(30) NOT NULL;
```

#### （3）修改字段名（CHANGE）

```sql
-- CHANGE 既能改名也能改类型（注意要写完整类型）
ALTER TABLE student CHANGE score grade DECIMAL(5,2) DEFAULT 0.00;
```

#### （4）删除字段

```sql
ALTER TABLE student DROP COLUMN id_card;
```

#### （5）重命名表

```sql
-- 方式1
ALTER TABLE student RENAME TO student_info;

-- 方式2
RENAME TABLE student_info TO student;
```

#### （6）增删约束

```sql
-- 添加主键（表中原来没有主键时）
ALTER TABLE student ADD PRIMARY KEY (id);

-- 添加唯一约束
ALTER TABLE student ADD CONSTRAINT uk_phone UNIQUE (phone);

-- 添加外键
ALTER TABLE student ADD CONSTRAINT fk_student_class2
FOREIGN KEY (class_id) REFERENCES class(id);

-- 删除外键（通过外键名删除）
ALTER TABLE student DROP FOREIGN KEY fk_student_class2;

-- 删除主键（注意：若主键自增，通常需先去掉自增）
ALTER TABLE student DROP PRIMARY KEY;
```

### 3.2 修改数据（UPDATE）

```sql
UPDATE 表名
SET 列1 = 值1, 列2 = 值2, ...
[WHERE 条件];
```

示例：

```sql
-- 修改单个字段
UPDATE student SET grade = 90.00 WHERE name = '张三';

-- 修改多个字段
UPDATE student SET age = 22, grade = 80.00 WHERE id = 3;

-- 基于原值修改
UPDATE student SET grade = grade + 5 WHERE class_id = 1;

-- 使用条件表达式
UPDATE student SET gender = '女' WHERE name = '李四';

-- 不带 WHERE 会修改整张表（非常危险）
UPDATE student SET grade = 0;
```

> 易错点：`UPDATE` 忘写 `WHERE` 会把全表都改掉。

### 3.3 删除数据（DELETE / TRUNCATE）

```sql
-- 删除满足条件的行
DELETE FROM 表名 [WHERE 条件];
```

示例：

```sql
-- 删除指定记录
DELETE FROM student WHERE id = 5;

-- 删除某个班级全部学生
DELETE FROM student WHERE class_id = 2;

-- 删除全表数据（保留表结构）
DELETE FROM student;
```

#### DELETE 与 TRUNCATE 对比（高频考点）

| 对比项 | DELETE | TRUNCATE |
|---|---|---|
| 类型 | DML（数据操作） | DDL（数据定义） |
| WHERE 条件 | 支持 | 不支持 |
| 删除速度 | 较慢（逐行删） | 较快 |
| 自增值 | 一般不重置（视情况） | 通常重置 |
| 回滚 | 事务中可回滚 | 一般不可回滚（DDL 特性） |
| 触发器 | 会触发 | 不触发 |

```sql
-- 清空表并重置自增
TRUNCATE TABLE student;
```

#### DROP / TRUNCATE / DELETE 区别

- `DELETE`：删数据（可按条件），表还在
- `TRUNCATE`：清空数据，表还在
- `DROP`：删除表对象本身（结构+数据都没了）

---

## 4. 查询

查询是 MySQL 最核心、考得最多的部分。

### 4.1 SELECT 基本语法

```sql
SELECT [DISTINCT] 字段列表 / 聚合函数 / 表达式
FROM 表名
[WHERE 条件]
[GROUP BY 分组字段]
[HAVING 分组后条件]
[ORDER BY 排序字段 ASC|DESC]
[LIMIT 起始位置, 条数];
```

### 4.2 执行顺序（理解题常考）

书写顺序：`SELECT -> FROM -> WHERE -> GROUP BY -> HAVING -> ORDER BY -> LIMIT`

逻辑执行顺序（简化）：
`FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT`

### 4.3 基础查询

```sql
-- 查询所有列
SELECT * FROM student;

-- 查询指定列
SELECT name, age, grade FROM student;

-- 列别名
SELECT name AS 姓名, grade AS 成绩 FROM student;

-- 表别名
SELECT s.name, s.grade FROM student s;

-- 去重
SELECT DISTINCT class_id FROM student;

-- 常量/表达式
SELECT name, grade, grade + 5 AS 加分后成绩 FROM student;
```

### 4.4 条件查询（WHERE）

#### （1）比较运算符

`=`、`!=` / `<>`、`>`、`>=`、`<`、`<=`

```sql
SELECT * FROM student WHERE age >= 20;
SELECT * FROM student WHERE class_id <> 1;
```

#### （2）逻辑运算符

`AND`、`OR`、`NOT`

```sql
SELECT * FROM student WHERE gender = '女' AND grade > 90;
SELECT * FROM student WHERE class_id = 1 OR class_id = 2;
SELECT * FROM student WHERE NOT (grade < 60);
```

#### （3）范围与集合

```sql
SELECT * FROM student WHERE grade BETWEEN 80 AND 95; -- 含边界
SELECT * FROM student WHERE class_id IN (1, 2);
SELECT * FROM student WHERE class_id NOT IN (1, 2);
```

#### （4）模糊查询 LIKE

- `%`：匹配任意多个字符（含0个）
- `_`：匹配任意一个字符

```sql
SELECT * FROM student WHERE name LIKE '张%';   -- 张开头
SELECT * FROM student WHERE name LIKE '%四%';  -- 包含"四"
SELECT * FROM student WHERE name LIKE '孙_';   -- 孙+一个字
```

#### （5）NULL 判断（易错）

```sql
-- 正确写法
SELECT * FROM student WHERE email IS NULL;
SELECT * FROM student WHERE email IS NOT NULL;

-- 错误写法（不能用 = NULL）
-- SELECT * FROM student WHERE email = NULL;
```

### 4.5 排序查询（ORDER BY）

```sql
-- 单字段排序（ASC 默认升序，DESC 降序）
SELECT * FROM student ORDER BY grade DESC;

-- 多字段排序：先按班级升序，班级相同按成绩降序
SELECT * FROM student ORDER BY class_id ASC, grade DESC;
```

### 4.6 聚合函数（统计查询）

常用聚合函数：`COUNT()`、`SUM()`、`AVG()`、`MAX()`、`MIN()`

```sql
SELECT COUNT(*) AS 总人数 FROM student;          -- 统计行数
SELECT COUNT(email) AS 有邮箱人数 FROM student;    -- 不统计 NULL
SELECT AVG(grade) AS 平均分 FROM student;
SELECT MAX(grade) AS 最高分, MIN(grade) AS 最低分 FROM student;
SELECT SUM(grade) AS 总分 FROM student;
```

> 注意：聚合函数会忽略 `NULL`（`COUNT(*)` 除外）。

### 4.7 分组查询（GROUP BY / HAVING）

```sql
-- 按班级分组统计人数和平均分
SELECT class_id, COUNT(*) AS 人数, AVG(grade) AS 平均分
FROM student
GROUP BY class_id;

-- 分组后筛选用 HAVING
SELECT class_id, AVG(grade) AS 平均分
FROM student
GROUP BY class_id
HAVING AVG(grade) >= 85;
```

#### WHERE 与 HAVING 区别（高频考点）

| 对比项 | WHERE | HAVING |
|---|---|---|
| 过滤时机 | 分组前 | 分组后 |
| 能否用聚合函数 | 不能（直接用） | 可以 |
| 常见搭配 | 普通条件筛选 | GROUP BY 后筛选 |

```sql
-- 先筛选 score > 60 的学生，再按班级分组统计
SELECT class_id, AVG(grade) AS 平均分
FROM student
WHERE grade > 60
GROUP BY class_id
HAVING COUNT(*) >= 2;
```

### 4.8 分页查询（LIMIT）

```sql
-- LIMIT 偏移量, 条数 （偏移量从 0 开始）
SELECT * FROM student ORDER BY grade DESC LIMIT 0, 3; -- 第1页，每页3条
SELECT * FROM student ORDER BY grade DESC LIMIT 3, 3; -- 第2页，每页3条

-- MySQL 也支持：LIMIT 条数 OFFSET 偏移量
SELECT * FROM student ORDER BY grade DESC LIMIT 3 OFFSET 0;
```

分页公式：`LIMIT (页码-1)*每页条数, 每页条数`

### 4.9 多表查询（连接查询）

#### 准备理解

- 内连接（INNER JOIN）：只返回两表匹配的数据
- 左连接（LEFT JOIN）：返回左表全部 + 右表匹配数据（无匹配为 NULL）
- 右连接（RIGHT JOIN）：返回右表全部 + 左表匹配数据

```sql
-- 内连接
SELECT s.id, s.name, c.class_name, s.grade
FROM student s
INNER JOIN class c ON s.class_id = c.id;

-- 左连接
SELECT s.id, s.name, c.class_name
FROM student s
LEFT JOIN class c ON s.class_id = c.id;

-- 右连接
SELECT s.id, s.name, c.class_name
FROM student s
RIGHT JOIN class c ON s.class_id = c.id;
```

> 实际开发中左连接更常见；`INNER JOIN` 的 `INNER` 可省略。

### 4.10 子查询

子查询是嵌套在另一个 SQL 语句中的查询语句。

```sql
-- 标量子查询：查询成绩高于平均分的学生
SELECT * FROM student
WHERE grade > (SELECT AVG(grade) FROM student);

-- 列子查询（配合 IN）
SELECT * FROM student
WHERE class_id IN (SELECT id FROM class WHERE class_name IN ('软件1班', '软件2班'));

-- EXISTS 子查询
SELECT * FROM class c
WHERE EXISTS (
  SELECT 1 FROM student s WHERE s.class_id = c.id
);
```

### 4.11 联合查询（UNION）

```sql
-- UNION 会去重，UNION ALL 不去重
SELECT name, grade FROM student WHERE class_id = 1
UNION
SELECT name, grade FROM student WHERE grade >= 90;
```

要求：两次查询的列数和列类型要兼容。

### 4.12 条件表达式（CASE WHEN）

```sql
SELECT
  name,
  grade,
  CASE
    WHEN grade >= 90 THEN '优秀'
    WHEN grade >= 80 THEN '良好'
    WHEN grade >= 60 THEN '及格'
    ELSE '不及格'
  END AS 等级
FROM student;
```

---

## 5. 视图

### 5.1 什么是视图

视图（View）是由 `SELECT` 查询定义的**虚拟表**：
- 本身不存储真实数据（一般情况下）
- 数据来自基表（真实表）
- 可以像表一样被查询

### 5.2 视图的作用

- 简化复杂查询（把复杂 SQL 封装起来）
- 提高复用性（同一查询逻辑多次使用）
- 提高安全性（只暴露部分字段/部分数据）
- 逻辑独立（基表结构变化时，可通过视图做一定适配）

### 5.3 创建视图

```sql
CREATE [OR REPLACE] VIEW 视图名 AS
SELECT 查询语句
[WITH CHECK OPTION];
```

示例：

```sql
-- 创建单表视图
CREATE VIEW v_student_simple AS
SELECT id, name, class_id, grade
FROM student;

-- 创建多表连接视图
CREATE OR REPLACE VIEW v_student_score AS
SELECT s.id, s.name, c.class_name, s.grade
FROM student s
LEFT JOIN class c ON s.class_id = c.id;
```

### 5.4 使用视图

```sql
-- 查询视图
SELECT * FROM v_student_score;

-- 带条件查询
SELECT * FROM v_student_score WHERE grade >= 90;

-- 视图也可以继续参与查询
SELECT class_name, AVG(grade) AS 平均分
FROM v_student_score
GROUP BY class_name;
```

### 5.5 修改视图

```sql
-- 方式1：CREATE OR REPLACE
CREATE OR REPLACE VIEW v_student_simple AS
SELECT id, name, gender, class_id, grade FROM student;

-- 方式2：ALTER VIEW
ALTER VIEW v_student_simple AS
SELECT id, name, grade FROM student;
```

### 5.6 删除视图

```sql
DROP VIEW IF EXISTS v_student_simple;
DROP VIEW IF EXISTS v_student_score;
```

### 5.7 查看视图

```sql
SHOW TABLES;                 -- 视图也会显示
SHOW FULL TABLES WHERE Table_type = 'VIEW';
SHOW CREATE VIEW v_student_score;
```

### 5.8 视图更新说明（了解）

简单视图（通常单表、无聚合/分组/去重/联合等）可能支持 `INSERT/UPDATE/DELETE`，并会影响基表数据；复杂视图一般不可更新。考试中更常考“视图是虚拟表、用于简化查询和权限控制”。

---

## 6. 索引

### 6.1 什么是索引

索引（Index）是帮助 MySQL **高效获取数据** 的数据结构（InnoDB 常用 B+Tree）。
可以把它理解为“目录”，能加快查询速度。

### 6.2 索引的优缺点

**优点：**
- 加快 `WHERE` 条件查询速度
- 加快排序和分组（`ORDER BY` / `GROUP BY`）的效率（合适时）
- 提高连接查询效率

**缺点：**
- 占用磁盘空间
- 降低写操作（`INSERT/UPDATE/DELETE`）速度，因为要维护索引

### 6.3 索引分类（常见）

| 分类 | 说明 |
|---|---|
| 主键索引 `PRIMARY` | 主键自动创建，唯一且非空 |
| 唯一索引 `UNIQUE` | 值唯一，可有 NULL（具体行为看版本/实现细节） |
| 普通索引 `INDEX` | 最普通的索引，无唯一限制 |
| 复合索引（联合索引） | 多个列组成一个索引 |
| 全文索引 `FULLTEXT` | 用于全文检索（了解） |

### 6.4 创建索引

```sql
-- 建表时创建
CREATE TABLE t_index_demo (
  id INT PRIMARY KEY AUTO_INCREMENT,      -- 主键索引
  name VARCHAR(50),
  phone VARCHAR(20),
  email VARCHAR(100),
  INDEX idx_name (name),                  -- 普通索引
  UNIQUE KEY uk_phone (phone),            -- 唯一索引
  KEY idx_name_email (name, email)        -- 复合索引
);

-- 建表后创建（方式1）
CREATE INDEX idx_name ON student(name);
CREATE UNIQUE INDEX uk_email2 ON student(email);

-- 建表后创建（方式2）
ALTER TABLE student ADD INDEX idx_grade (grade);
ALTER TABLE student ADD UNIQUE uk_phone2 (phone);
```

### 6.5 查看索引

```sql
SHOW INDEX FROM student;
```

重点关注字段：
- `Key_name`：索引名
- `Column_name`：索引列
- `Non_unique`：是否非唯一（0 表示唯一）
- `Seq_in_index`：复合索引中列的顺序

### 6.6 删除索引

```sql
DROP INDEX idx_name ON student;
DROP INDEX uk_email2 ON student;

-- 或
ALTER TABLE student DROP INDEX idx_grade;
```

### 6.7 复合索引与最左前缀原则（重点）

假设有复合索引：`idx_class_grade (class_id, grade)`

```sql
CREATE INDEX idx_class_grade ON student(class_id, grade);
```

能较好利用索引的情况（示例）：
- `WHERE class_id = 1`
- `WHERE class_id = 1 AND grade = 90`

不一定能充分利用的情况（示例）：
- `WHERE grade = 90`（跳过了最左列 `class_id`）

> 口诀：复合索引遵循**最左前缀原则**。

### 6.8 什么情况下适合建索引

- 经常出现在 `WHERE` 条件中的列
- 经常用于 `JOIN` 连接的列
- 经常用于 `ORDER BY` / `GROUP BY` 的列
- 区分度高的列（如学号、手机号）

### 6.9 什么情况下不适合建索引

- 数据量很小的表
- 频繁增删改的列/表（维护成本高）
- 区分度低的列（如性别、状态只有少数值）
- 很少被查询使用的列

### 6.10 EXPLAIN（了解）

```sql
EXPLAIN SELECT * FROM student WHERE name = '张三';
```

可用于查看 SQL 执行计划，判断是否使用了索引（如 `key` 字段）。

---

## 7. 存储过程

### 7.1 什么是存储过程

存储过程（Stored Procedure）是存储在数据库中的一组 SQL 语句集合，可以被程序或用户调用。
优点：可复用、减少重复 SQL、可封装业务逻辑；缺点：调试和移植相对麻烦。

### 7.2 基本语法

```sql
DELIMITER //

CREATE PROCEDURE 存储过程名([参数列表])
BEGIN
  -- SQL 语句
END //

DELIMITER ;
```

说明：
- MySQL 默认语句结束符是 `;`
- 存储过程体内部也有 `;`，所以要先用 `DELIMITER` 临时修改结束符

### 7.3 参数类型（重点）

| 类型 | 含义 | 说明 |
|---|---|---|
| `IN` | 输入参数 | 调用时传入，过程内部使用（默认） |
| `OUT` | 输出参数 | 过程内部赋值，调用后可取出 |
| `INOUT` | 输入输出参数 | 既能传入，也能被过程修改后返回 |

### 7.4 示例

#### （1）无参存储过程

```sql
DELIMITER //

CREATE PROCEDURE get_all_students()
BEGIN
  SELECT * FROM student;
END //

DELIMITER ;

CALL get_all_students();
```

#### （2）IN 参数

```sql
DELIMITER //

CREATE PROCEDURE get_student_by_class(IN cid INT)
BEGIN
  SELECT * FROM student WHERE class_id = cid;
END //

DELIMITER ;

CALL get_student_by_class(1);
```

#### （3）OUT 参数

```sql
DELIMITER //

CREATE PROCEDURE count_student(OUT total INT)
BEGIN
  SELECT COUNT(*) INTO total FROM student;
END //

DELIMITER ;

CALL count_student(@total);
SELECT @total AS 学生总数;
```

#### （4）INOUT 参数

```sql
DELIMITER //

CREATE PROCEDURE add_score(INOUT num DECIMAL(5,2), IN inc DECIMAL(5,2))
BEGIN
  SET num = num + inc;
END //

DELIMITER ;

SET @score = 80;
CALL add_score(@score, 5);
SELECT @score; -- 85
```

### 7.5 变量（了解/常考基础）

```sql
DELIMITER //

CREATE PROCEDURE calc_avg(OUT avg_score DECIMAL(5,2))
BEGIN
  DECLARE total_score DECIMAL(10,2) DEFAULT 0; -- 局部变量
  DECLARE stu_count INT DEFAULT 0;

  SELECT SUM(grade), COUNT(*) INTO total_score, stu_count FROM student;
  SET avg_score = total_score / stu_count;
END //

DELIMITER ;
```

- 局部变量：`DECLARE` 声明，只在 `BEGIN...END` 内有效
- 用户变量：`@变量名`，当前会话有效

### 7.6 流程控制（常见考点）

#### IF 判断

```sql
DELIMITER //

CREATE PROCEDURE judge_score(IN s INT, OUT level VARCHAR(20))
BEGIN
  IF s >= 90 THEN
    SET level = '优秀';
  ELSEIF s >= 60 THEN
    SET level = '及格';
  ELSE
    SET level = '不及格';
  END IF;
END //

DELIMITER ;

CALL judge_score(85, @level);
SELECT @level;
```

#### CASE

```sql
DELIMITER //

CREATE PROCEDURE judge_level(IN s INT, OUT level VARCHAR(20))
BEGIN
  CASE
    WHEN s >= 90 THEN SET level = '优秀';
    WHEN s >= 80 THEN SET level = '良好';
    WHEN s >= 60 THEN SET level = '及格';
    ELSE SET level = '不及格';
  END CASE;
END //

DELIMITER ;
```

#### WHILE 循环

```sql
DELIMITER //

CREATE PROCEDURE sum_n(IN n INT, OUT result INT)
BEGIN
  DECLARE i INT DEFAULT 1;
  SET result = 0;
  WHILE i <= n DO
    SET result = result + i;
    SET i = i + 1;
  END WHILE;
END //

DELIMITER ;

CALL sum_n(100, @res);
SELECT @res; -- 5050
```

### 7.7 存储过程的查看与删除

```sql
-- 查看数据库中的存储过程
SHOW PROCEDURE STATUS WHERE Db = 'school';

-- 查看创建语句
SHOW CREATE PROCEDURE get_student_by_class;

-- 删除存储过程
DROP PROCEDURE IF EXISTS get_student_by_class;
DROP PROCEDURE IF EXISTS count_student;
```

---

## 8. 权限

MySQL 权限管理的核心是：**用户 + 权限 + 授权范围（库/表）**。

### 8.1 用户管理

```sql
-- 查看用户（mysql.user 表）
SELECT user, host FROM mysql.user;

-- 创建用户
CREATE USER 'testuser'@'localhost' IDENTIFIED BY '123456';

-- 创建允许任意主机连接的用户（% 表示任意主机）
CREATE USER 'devuser'@'%' IDENTIFIED BY '123456';

-- 修改用户名（了解）
RENAME USER 'testuser'@'localhost' TO 'testuser2'@'localhost';

-- 修改密码
ALTER USER 'testuser2'@'localhost' IDENTIFIED BY 'newpass123';

-- 删除用户
DROP USER IF EXISTS 'testuser2'@'localhost';
```

说明：
- `'用户名'@'主机'` 共同标识一个账号
- `localhost` 只允许本机登录
- `%` 允许远程登录（需同时考虑网络/防火墙/MySQL 配置）

### 8.2 授权（GRANT）

```sql
GRANT 权限列表 ON 数据库名.表名 TO '用户名'@'主机';
```

示例：

```sql
-- 授予查询权限（单表）
GRANT SELECT ON school.student TO 'testuser'@'localhost';

-- 授予多个权限（单表）
GRANT SELECT, INSERT, UPDATE ON school.student TO 'testuser'@'localhost';

-- 授予某个数据库下所有表的权限
GRANT ALL PRIVILEGES ON school.* TO 'testuser'@'localhost';

-- 授予所有数据库所有表权限（谨慎）
GRANT ALL PRIVILEGES ON *.* TO 'testuser'@'localhost';

-- 授予权限并允许该用户继续给别人授权（慎用）
GRANT SELECT ON school.* TO 'testuser'@'localhost' WITH GRANT OPTION;
```

### 8.3 查看权限

```sql
-- 查看当前用户权限
SHOW GRANTS;

-- 查看指定用户权限
SHOW GRANTS FOR 'testuser'@'localhost';
```

### 8.4 撤销权限（REVOKE）

```sql
REVOKE 权限列表 ON 数据库名.表名 FROM '用户名'@'主机';
```

示例：

```sql
-- 撤销插入权限
REVOKE INSERT ON school.student FROM 'testuser'@'localhost';

-- 撤销某库所有权限
REVOKE ALL PRIVILEGES ON school.* FROM 'testuser'@'localhost';
```

### 8.5 刷新权限

```sql
FLUSH PRIVILEGES;
```

> 一般使用 `GRANT/REVOKE/CREATE USER/ALTER USER` 等标准语句会自动生效；但手动改权限表时需要 `FLUSH PRIVILEGES`。

### 8.6 常见权限汇总

| 权限 | 作用 |
|---|---|
| `SELECT` | 查询数据 |
| `INSERT` | 插入数据 |
| `UPDATE` | 修改数据 |
| `DELETE` | 删除数据 |
| `CREATE` | 创建数据库/表 |
| `ALTER` | 修改表结构 |
| `DROP` | 删除数据库/表/视图等 |
| `INDEX` | 创建/删除索引 |
| `CREATE VIEW` | 创建视图 |
| `EXECUTE` | 执行存储过程/函数 |
| `GRANT OPTION` | 将自己的权限授予他人 |
| `ALL PRIVILEGES` | 所有权限（不含 GRANT OPTION，除非特别指定） |

### 8.7 权限范围（粒度）

- 全局：`*.*`（所有库所有表）
- 数据库级：`school.*`（school 库下所有表）
- 表级：`school.student`（某张表）
- 列级（了解）：可对某些列授权

```sql
-- 列级授权示例（了解）
GRANT SELECT(name, grade) ON school.student TO 'testuser'@'localhost';
```

---

## 9. 期末高频易错点总结

1. **SQL 语句顺序**：`SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY ... LIMIT`
2. **WHERE vs HAVING**：WHERE 分组前过滤，HAVING 分组后过滤；聚合函数常配 HAVING
3. **NULL 判断**：必须用 `IS NULL` / `IS NOT NULL`，不能用 `= NULL`
4. **DELETE vs TRUNCATE vs DROP**：删行数据 / 清空表数据 / 删表本身
5. **外键**：从表外键值必须在主表中存在（或 NULL）
6. **复合索引最左前缀**：索引 `(a,b)` 能用于 `a`、`a+b`，不保证用于只有 `b`
7. **存储过程**：记得 `DELIMITER`，参数分 `IN/OUT/INOUT`
8. **权限命令**：授权 `GRANT`，回收 `REVOKE`，查看 `SHOW GRANTS`

---

## 10. 综合练习（自测）

```sql
-- 1. 创建表
CREATE TABLE teacher (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL,
  dept VARCHAR(50)
);

-- 2. 添加数据
INSERT INTO teacher (name, dept) VALUES ('张老师', '计算机系'), ('李老师', '软件系');

-- 3. 修改表和数据
ALTER TABLE teacher ADD phone VARCHAR(20);
UPDATE teacher SET phone = '13800000000' WHERE name = '张老师';

-- 4. 查询（分组+排序）
SELECT class_id, COUNT(*) cnt, AVG(grade) avg_score
FROM student
GROUP BY class_id
HAVING AVG(grade) >= 80
ORDER BY avg_score DESC;

-- 5. 视图
CREATE VIEW v_pass_student AS
SELECT name, grade FROM student WHERE grade >= 60;

-- 6. 索引
CREATE INDEX idx_student_name ON student(name);

-- 7. 存储过程
DELIMITER //
CREATE PROCEDURE get_pass_students()
BEGIN
  SELECT * FROM student WHERE grade >= 60;
END //
DELIMITER ;

-- 8. 权限
CREATE USER 'exam'@'localhost' IDENTIFIED BY '123456';
GRANT SELECT ON school.* TO 'exam'@'localhost';
SHOW GRANTS FOR 'exam'@'localhost';
```

> 建议复习方式：先背语法骨架，再手敲一遍上面的 SQL，最后重点练“查询 + 分组 + 连接 + 子查询”。