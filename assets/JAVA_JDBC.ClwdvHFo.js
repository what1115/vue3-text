import{H as e,K as t,Tt as n,U as r,_ as i,g as a,it as o,x as s,yt as c}from"./framework.B15IuSx8.js";import{n as l}from"./theme.BhDNqI-8.js";import"./chunks/vue-i18n.Rx0tBbk3.js";import{n as u,r as d}from"./chunks/vue-router.DXNIAXyK.js";var f={__name:`JAVA_JDBC`,setup(f,{expose:p}){let m=c(JSON.parse(`{"title":"java学习","description":"","frontmatter":{"title":"java学习","date":"2026-09-25","updated":"2026-10-3","categories":["Valaxy 笔记"],"tags":["学习"]},"headers":[{"level":3,"title":"数据库连接参数","slug":"数据库连接参数","link":"#数据库连接参数","children":[]},{"level":3,"title":"JDBC 三大核心对象","slug":"jdbc-三大核心对象","link":"#jdbc-三大核心对象","children":[]},{"level":3,"title":"核心业务逻辑","slug":"核心业务逻辑","link":"#核心业务逻辑","children":[{"level":4,"title":"获取连接","slug":"获取连接","link":"#获取连接","children":[]},{"level":4,"title":"SQL命令","slug":"sql命令","link":"#sql命令","children":[]},{"level":4,"title":"创建 PreparedStatement","slug":"创建-preparedstatement","link":"#创建-preparedstatement","children":[]},{"level":4,"title":"参数","slug":"参数","link":"#参数","children":[]},{"level":4,"title":"执行","slug":"执行","link":"#执行","children":[]},{"level":4,"title":"遍历结果集","slug":"遍历结果集","link":"#遍历结果集","children":[]},{"level":4,"title":"封装Emp对象","slug":"封装emp对象","link":"#封装emp对象","children":[]}]},{"level":3,"title":"catch块 异常处理","slug":"catch块-异常处理","link":"#catch块-异常处理","children":[]},{"level":3,"title":"finally 释放资源","slug":"finally-释放资源","link":"#finally-释放资源","children":[]}],"relativePath":"pages/posts/JAVA_JDBC.md"}`)),h=d(),g=u(),_=Object.assign(g.meta.frontmatter||{},m.value?.frontmatter||{});return h.currentRoute.value.data=m.value,r(`valaxy:frontmatter`,_),globalThis.$frontmatter=_,p({frontmatter:{title:`java学习`,date:`2026-09-25`,updated:`2026-10-3`,categories:[`Valaxy 笔记`],tags:[`学习`]}}),(r,c)=>{let u=l;return e(),i(u,{frontmatter:n(_)},{"main-content-md":o(()=>[...c[0]||=[a(`h1`,{id:`java-初步使用jdbc-操作数据库`,tabindex:`-1`},[s(`Java 初步使用JDBC 操作数据库 `),a(`a`,{class:`header-anchor`,href:`#java-初步使用jdbc-操作数据库`,"aria-label":`Permalink to "Java 初步使用JDBC 操作数据库"`},`​`)],-1),a(`h3`,{id:`数据库连接参数`,tabindex:`-1`},[s(`数据库连接参数 `),a(`a`,{class:`header-anchor`,href:`#数据库连接参数`,"aria-label":`Permalink to "数据库连接参数"`},`​`)],-1),a(`div`,{class:`language-`},[a(`button`,{title:`Copy code`,class:`copy`}),a(`span`,{class:`lang`}),a(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[a(`code`,{"v-pre":``},[a(`span`,{class:`line`},[a(`span`,null,`String url = "jdbc:mysql://localhost:3306/test";`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`String username = "root";`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`String password = "123456";`)])])]),a(`button`,{class:`code-block-unfold-btn`})],-1),a(`ul`,null,[a(`li`,null,[a(`code`,null,`url`),s(`：JDBC 连接地址，`),a(`code`,null,`localhost:3306`),s(` 是 MySQL 默认主机和端口，`),a(`code`,null,`test`),s(` 是数据库名`)]),a(`li`,null,[a(`code`,null,`username`),s(),a(`code`,null,`数据库账号`)]),a(`li`,null,"password`：数据库密码")],-1),a(`h3`,{id:`jdbc-三大核心对象`,tabindex:`-1`},[s(`JDBC 三大核心对象 `),a(`a`,{class:`header-anchor`,href:`#jdbc-三大核心对象`,"aria-label":`Permalink to "JDBC 三大核心对象"`},`​`)],-1),a(`div`,{class:`language-`},[a(`button`,{title:`Copy code`,class:`copy`}),a(`span`,{class:`lang`}),a(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[a(`code`,{"v-pre":``},[a(`span`,{class:`line`},[a(`span`,null,`Connection conn = null;`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`PreparedStatement stmt = null;`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`ResultSet rs = null;`)])])]),a(`button`,{class:`code-block-unfold-btn`})],-1),a(`table`,null,[a(`thead`,null,[a(`tr`,null,[a(`th`,null,`对象`),a(`th`,null,`作用`)])]),a(`tbody`,null,[a(`tr`,null,[a(`td`,null,[a(`code`,null,`Connection`)]),a(`td`,null,`代表与数据库的一次连接会话`)]),a(`tr`,null,[a(`td`,null,[a(`code`,null,`PreparedStatement`)]),a(`td`,null,[s(`预编译 SQL 语句对象，支持 `),a(`code`,null,`?`),s(` 占位符，能防止 SQL 注入`)])]),a(`tr`,null,[a(`td`,null,[a(`code`,null,`ResultSet`)]),a(`td`,null,`查询结果集，类似一个游标，逐行读取数据`)])])],-1),a(`h3`,{id:`核心业务逻辑`,tabindex:`-1`},[s(`核心业务逻辑 `),a(`a`,{class:`header-anchor`,href:`#核心业务逻辑`,"aria-label":`Permalink to "核心业务逻辑"`},`​`)],-1),a(`h4`,{id:`获取连接`,tabindex:`-1`},[s(`获取连接 `),a(`a`,{class:`header-anchor`,href:`#获取连接`,"aria-label":`Permalink to "获取连接"`},`​`)],-1),a(`ul`,null,[a(`li`,null,[a(`code`,null,`数据库驱动 `)])],-1),a(`div`,{class:`language-`},[a(`button`,{title:`Copy code`,class:`copy`}),a(`span`,{class:`lang`}),a(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[a(`code`,{"v-pre":``},[a(`span`,{class:`line`},[a(`span`,null,`conn = DriverManager.getConnection(url, username, password);`)])])]),a(`button`,{class:`code-block-unfold-btn`})],-1),a(`h4`,{id:`sql命令`,tabindex:`-1`},[s(`SQL命令 `),a(`a`,{class:`header-anchor`,href:`#sql命令`,"aria-label":`Permalink to "SQL命令"`},`​`)],-1),a(`div`,{class:`language-`},[a(`button`,{title:`Copy code`,class:`copy`}),a(`span`,{class:`lang`}),a(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[a(`code`,{"v-pre":``},[a(`span`,{class:`line`},[a(`span`,null,`String sql = "select * from emp where name = ? and phone = ?"; // ? 是占位符`)])])]),a(`button`,{class:`code-block-unfold-btn`})],-1),a(`h4`,{id:`创建-preparedstatement`,tabindex:`-1`},[s(`\xA0创建 PreparedStatement `),a(`a`,{class:`header-anchor`,href:`#创建-preparedstatement`,"aria-label":`Permalink to "\xA0创建 PreparedStatement"`},`​`)],-1),a(`div`,{class:`language-`},[a(`button`,{title:`Copy code`,class:`copy`}),a(`span`,{class:`lang`}),a(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[a(`code`,{"v-pre":``},[a(`span`,{class:`line`},[a(`span`,null,`stmt = conn.prepareStatement(sql); // 把 SQL 发送给数据库进行预编译`)])])]),a(`button`,{class:`code-block-unfold-btn`})],-1),a(`p`,null,`%%优点：性能好（可复用执行计划）、安全（防 SQL 注入）%%`,-1),a(`h4`,{id:`参数`,tabindex:`-1`},[s(`参数 `),a(`a`,{class:`header-anchor`,href:`#参数`,"aria-label":`Permalink to "参数"`},`​`)],-1),a(`div`,{class:`language-`},[a(`button`,{title:`Copy code`,class:`copy`}),a(`span`,{class:`lang`}),a(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[a(`code`,{"v-pre":``},[a(`span`,{class:`line`},[a(`span`,null,`stmt.setString(1, "王大岁");`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`stmt.setString(2, "17637191904");`)])])]),a(`button`,{class:`code-block-unfold-btn`})],-1),a(`p`,null,[a(`strong`,null,[a(`code`,null,`setString(int index, String value)`)]),s(` 索引从 `),a(`strong`,null,`1`),s(` 开始`)],-1),a(`h4`,{id:`执行`,tabindex:`-1`},[s(`执行 `),a(`a`,{class:`header-anchor`,href:`#执行`,"aria-label":`Permalink to "执行"`},`​`)],-1),a(`div`,{class:`language-`},[a(`button`,{title:`Copy code`,class:`copy`}),a(`span`,{class:`lang`}),a(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[a(`code`,{"v-pre":``},[a(`span`,{class:`line`},[a(`span`,null,`rs = stmt.executeQuery();`)])])]),a(`button`,{class:`code-block-unfold-btn`})],-1),a(`h4`,{id:`遍历结果集`,tabindex:`-1`},[s(`遍历结果集 `),a(`a`,{class:`header-anchor`,href:`#遍历结果集`,"aria-label":`Permalink to "遍历结果集"`},`​`)],-1),a(`div`,{class:`language-`},[a(`button`,{title:`Copy code`,class:`copy`}),a(`span`,{class:`lang`}),a(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[a(`code`,{"v-pre":``},[a(`span`,{class:`line`},[a(`span`,null,`while (rs.next()) { ... }`)])])]),a(`button`,{class:`code-block-unfold-btn`})],-1),a(`h4`,{id:`封装emp对象`,tabindex:`-1`},[s(`封装Emp对象 `),a(`a`,{class:`header-anchor`,href:`#封装emp对象`,"aria-label":`Permalink to "封装Emp对象"`},`​`)],-1),a(`div`,{class:`language-`},[a(`button`,{title:`Copy code`,class:`copy`}),a(`span`,{class:`lang`}),a(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[a(`code`,{"v-pre":``},[a(`span`,{class:`line`},[a(`span`,null,`Emp emp = new Emp();`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`emp.setId(rs.getLong("id"));`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`emp.setEmployeeNo(rs.getString("employee_no"));`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`emp.setName(rs.getString("name"));`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`emp.setGender(rs.getInt("gender"));`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`emp.setBirthDate(rs.getObject("birth_date", LocalDate.class));`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`emp.setIdCard(rs.getString("id_card"));`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`emp.setPhone(rs.getString("phone"));`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`emp.setEmail(rs.getString("email"));`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`emp.setDepartmentId(rs.getLong("department_id"));`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`emp.setPosition(rs.getString("position"));`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`emp.setHireDate(rs.getObject("hire_date", LocalDate.class));`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`emp.setSalary(rs.getBigDecimal("salary"));`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`emp.setTerminationDate(rs.getObject("termination_date", LocalDate.class));`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`emp.setCreatedDate(rs.getObject("created_date", LocalDateTime.class));`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`emp.setUpdatedDate(rs.getObject("updated_date", LocalDateTime.class));`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`emp.setIsDeleted(rs.getInt("is_deleted"));`)])])]),a(`button`,{class:`code-block-unfold-btn`})],-1),a(`hr`,null,null,-1),a(`blockquote`,null,[a(`p`,null,`Emp类 添加 @Data // 自动添加get set 方法 @AllArgsConstructor // 自动添加全参构造 @NoArgsConstructor // 自动添加无参构造`)],-1),a(`div`,{class:`language-`},[a(`button`,{title:`Copy code`,class:`copy`}),a(`span`,{class:`lang`}),a(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[a(`code`,{"v-pre":``},[a(`span`,{class:`line`},[a(`span`,null,`@Data`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`@AllArgsConstructor`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`@NoArgsConstructor`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`public class Emp {`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    /** 主键 */`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    private Long id;`)]),s(`
`),a(`span`,{class:`line`},[a(`span`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    /** 工号 */`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    private String employeeNo;`)]),s(`
`),a(`span`,{class:`line`},[a(`span`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    /** 姓名 */`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    private String name;`)]),s(`
`),a(`span`,{class:`line`},[a(`span`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    /** 性别：0-未知 1-男 2-女 */`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    private Integer gender;`)]),s(`
`),a(`span`,{class:`line`},[a(`span`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    /** 出生日期 */`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    private LocalDate birthDate;`)]),s(`
`),a(`span`,{class:`line`},[a(`span`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    /** 身份证号 */`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    private String idCard;`)]),s(`
`),a(`span`,{class:`line`},[a(`span`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    /** 手机号码 */`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    private String phone;`)]),s(`
`),a(`span`,{class:`line`},[a(`span`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    /** 邮箱 */`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    private String email;`)]),s(`
`),a(`span`,{class:`line`},[a(`span`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    /** 部门ID */`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    private Long departmentId;`)]),s(`
`),a(`span`,{class:`line`},[a(`span`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    /** 职位 */`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    private String position;`)]),s(`
`),a(`span`,{class:`line`},[a(`span`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    /** 入职日期 */`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    private LocalDate hireDate;`)]),s(`
`),a(`span`,{class:`line`},[a(`span`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    /** 基本工资 */`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    private BigDecimal salary;`)]),s(`
`),a(`span`,{class:`line`},[a(`span`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    /** 离职日期 */`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    private LocalDate terminationDate;`)]),s(`
`),a(`span`,{class:`line`},[a(`span`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    /** 创建时间 */`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    private LocalDateTime createdDate;`)]),s(`
`),a(`span`,{class:`line`},[a(`span`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    /** 更新时间 */`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    private LocalDateTime updatedDate;`)]),s(`
`),a(`span`,{class:`line`},[a(`span`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    /** 是否删除：0-正常 1-删除 */`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    private Integer isDeleted;`)]),s(`
`),a(`span`,{class:`line`},[a(`span`)]),s(`
`),a(`span`,{class:`line`},[a(`span`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`}`)])])]),a(`button`,{class:`code-block-unfold-btn`})],-1),a(`h3`,{id:`catch块-异常处理`,tabindex:`-1`},[s(`catch块 异常处理 `),a(`a`,{class:`header-anchor`,href:`#catch块-异常处理`,"aria-label":`Permalink to "catch块 异常处理"`},`​`)],-1),a(`div`,{class:`language-`},[a(`button`,{title:`Copy code`,class:`copy`}),a(`span`,{class:`lang`}),a(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[a(`code`,{"v-pre":``},[a(`span`,{class:`line`},[a(`span`,null,`catch (Exception e) {`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    e.printStackTrace();`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`}`)])])]),a(`button`,{class:`code-block-unfold-btn`})],-1),a(`h3`,{id:`finally-释放资源`,tabindex:`-1`},[s(`finally 释放资源 `),a(`a`,{class:`header-anchor`,href:`#finally-释放资源`,"aria-label":`Permalink to "finally 释放资源"`},`​`)],-1),a(`div`,{class:`language-`},[a(`button`,{title:`Copy code`,class:`copy`}),a(`span`,{class:`lang`}),a(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[a(`code`,{"v-pre":``},[a(`span`,{class:`line`},[a(`span`,null,`finally {`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    try {`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`        if (rs != null) rs.close();`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`        if (stmt != null) stmt.close();`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`        if (conn != null) conn.close();`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    } catch (SQLException se) {`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`        se.printStackTrace();`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`    }`)]),s(`
`),a(`span`,{class:`line`},[a(`span`,null,`}`)])])]),a(`button`,{class:`code-block-unfold-btn`})],-1)]]),main:o(()=>[t(r.$slots,`main`)]),"main-header":o(()=>[t(r.$slots,`main-header`)]),"main-header-after":o(()=>[t(r.$slots,`main-header-after`)]),"main-nav":o(()=>[t(r.$slots,`main-nav`)]),"main-content-before":o(()=>[t(r.$slots,`main-content-before`)]),"main-content":o(()=>[t(r.$slots,`main-content`)]),"main-content-after":o(()=>[t(r.$slots,`main-content-after`)]),"main-nav-before":o(()=>[t(r.$slots,`main-nav-before`)]),"main-nav-after":o(()=>[t(r.$slots,`main-nav-after`)]),comment:o(()=>[t(r.$slots,`comment`)]),footer:o(()=>[t(r.$slots,`footer`)]),aside:o(()=>[t(r.$slots,`aside`)]),"aside-custom":o(()=>[t(r.$slots,`aside-custom`)]),default:o(()=>[t(r.$slots,`default`)]),_:3},8,[`frontmatter`])}}};export{f as default};