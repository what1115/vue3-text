import{J as e,S as t,St as l,U as d,W as i,_,kt as o,ot as s,v as c}from"./framework.BmSUMirZ.js";import{n}from"./theme.CJTvpKgx.js";import"./chunks/vue-i18n.CQmnpsAp.js";import{n as u,r}from"./chunks/vue-router.DTxv5JZE.js";var f={__name:`JAVA_JDBC`,setup(f,{expose:p}){let m=l(JSON.parse(`{"title":"java学习","description":"","frontmatter":{"title":"java学习","date":"2026-09-25","updated":"2026-10-3","categories":["Valaxy 笔记"],"tags":["学习"]},"headers":[{"level":3,"title":"数据库连接参数","slug":"数据库连接参数","link":"#数据库连接参数","children":[]},{"level":3,"title":"JDBC 三大核心对象","slug":"jdbc-三大核心对象","link":"#jdbc-三大核心对象","children":[]},{"level":3,"title":"核心业务逻辑","slug":"核心业务逻辑","link":"#核心业务逻辑","children":[{"level":4,"title":"获取连接","slug":"获取连接","link":"#获取连接","children":[]},{"level":4,"title":"SQL命令","slug":"sql命令","link":"#sql命令","children":[]},{"level":4,"title":"创建 PreparedStatement","slug":"创建-preparedstatement","link":"#创建-preparedstatement","children":[]},{"level":4,"title":"参数","slug":"参数","link":"#参数","children":[]},{"level":4,"title":"执行","slug":"执行","link":"#执行","children":[]},{"level":4,"title":"遍历结果集","slug":"遍历结果集","link":"#遍历结果集","children":[]},{"level":4,"title":"封装Emp对象","slug":"封装emp对象","link":"#封装emp对象","children":[]}]},{"level":3,"title":"catch块 异常处理","slug":"catch块-异常处理","link":"#catch块-异常处理","children":[]},{"level":3,"title":"finally 释放资源","slug":"finally-释放资源","link":"#finally-释放资源","children":[]}],"relativePath":"pages/posts/JAVA_JDBC.md"}`)),h=r(),g=u(),a=Object.assign(g.meta.frontmatter||{},m.value?.frontmatter||{});return h.currentRoute.value.data=m.value,i(`valaxy:frontmatter`,a),globalThis.$frontmatter=a,p({frontmatter:{title:`java学习`,date:`2026-09-25`,updated:`2026-10-3`,categories:[`Valaxy 笔记`],tags:[`学习`]}}),(l,i)=>{let u=n;return d(),c(u,{frontmatter:o(a)},{"main-content-md":s(()=>[...i[0]||=[_(`h1`,{id:`java-初步使用jdbc-操作数据库`,tabindex:`-1`},[t(`Java 初步使用JDBC 操作数据库 `),_(`a`,{class:`header-anchor`,href:`#java-初步使用jdbc-操作数据库`,"aria-label":`Permalink to "Java 初步使用JDBC 操作数据库"`},`​`)],-1),_(`h3`,{id:`数据库连接参数`,tabindex:`-1`},[t(`数据库连接参数 `),_(`a`,{class:`header-anchor`,href:`#数据库连接参数`,"aria-label":`Permalink to "数据库连接参数"`},`​`)],-1),_(`div`,{class:`language-`},[_(`button`,{title:`Copy code`,class:`copy`}),_(`span`,{class:`lang`}),_(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[_(`code`,{"v-pre":``},[_(`span`,{class:`line`},[_(`span`,null,`String url = "jdbc:mysql://localhost:3306/test";`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`String username = "root";`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`String password = "123456";`)])])]),_(`button`,{class:`code-block-unfold-btn`})],-1),_(`ul`,null,[_(`li`,null,[_(`code`,null,`url`),t(`：JDBC 连接地址，`),_(`code`,null,`localhost:3306`),t(` 是 MySQL 默认主机和端口，`),_(`code`,null,`test`),t(` 是数据库名`)]),_(`li`,null,[_(`code`,null,`username`),t(),_(`code`,null,`数据库账号`)]),_(`li`,null,"password`：数据库密码")],-1),_(`h3`,{id:`jdbc-三大核心对象`,tabindex:`-1`},[t(`JDBC 三大核心对象 `),_(`a`,{class:`header-anchor`,href:`#jdbc-三大核心对象`,"aria-label":`Permalink to "JDBC 三大核心对象"`},`​`)],-1),_(`div`,{class:`language-`},[_(`button`,{title:`Copy code`,class:`copy`}),_(`span`,{class:`lang`}),_(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[_(`code`,{"v-pre":``},[_(`span`,{class:`line`},[_(`span`,null,`Connection conn = null;`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`PreparedStatement stmt = null;`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`ResultSet rs = null;`)])])]),_(`button`,{class:`code-block-unfold-btn`})],-1),_(`table`,null,[_(`thead`,null,[_(`tr`,null,[_(`th`,null,`对象`),_(`th`,null,`作用`)])]),_(`tbody`,null,[_(`tr`,null,[_(`td`,null,[_(`code`,null,`Connection`)]),_(`td`,null,`代表与数据库的一次连接会话`)]),_(`tr`,null,[_(`td`,null,[_(`code`,null,`PreparedStatement`)]),_(`td`,null,[t(`预编译 SQL 语句对象，支持 `),_(`code`,null,`?`),t(` 占位符，能防止 SQL 注入`)])]),_(`tr`,null,[_(`td`,null,[_(`code`,null,`ResultSet`)]),_(`td`,null,`查询结果集，类似一个游标，逐行读取数据`)])])],-1),_(`h3`,{id:`核心业务逻辑`,tabindex:`-1`},[t(`核心业务逻辑 `),_(`a`,{class:`header-anchor`,href:`#核心业务逻辑`,"aria-label":`Permalink to "核心业务逻辑"`},`​`)],-1),_(`h4`,{id:`获取连接`,tabindex:`-1`},[t(`获取连接 `),_(`a`,{class:`header-anchor`,href:`#获取连接`,"aria-label":`Permalink to "获取连接"`},`​`)],-1),_(`ul`,null,[_(`li`,null,[_(`code`,null,`数据库驱动 `)])],-1),_(`div`,{class:`language-`},[_(`button`,{title:`Copy code`,class:`copy`}),_(`span`,{class:`lang`}),_(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[_(`code`,{"v-pre":``},[_(`span`,{class:`line`},[_(`span`,null,`conn = DriverManager.getConnection(url, username, password);`)])])]),_(`button`,{class:`code-block-unfold-btn`})],-1),_(`h4`,{id:`sql命令`,tabindex:`-1`},[t(`SQL命令 `),_(`a`,{class:`header-anchor`,href:`#sql命令`,"aria-label":`Permalink to "SQL命令"`},`​`)],-1),_(`div`,{class:`language-`},[_(`button`,{title:`Copy code`,class:`copy`}),_(`span`,{class:`lang`}),_(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[_(`code`,{"v-pre":``},[_(`span`,{class:`line`},[_(`span`,null,`String sql = "select * from emp where name = ? and phone = ?"; // ? 是占位符`)])])]),_(`button`,{class:`code-block-unfold-btn`})],-1),_(`h4`,{id:`创建-preparedstatement`,tabindex:`-1`},[t(`\xA0创建 PreparedStatement `),_(`a`,{class:`header-anchor`,href:`#创建-preparedstatement`,"aria-label":`Permalink to "\xA0创建 PreparedStatement"`},`​`)],-1),_(`div`,{class:`language-`},[_(`button`,{title:`Copy code`,class:`copy`}),_(`span`,{class:`lang`}),_(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[_(`code`,{"v-pre":``},[_(`span`,{class:`line`},[_(`span`,null,`stmt = conn.prepareStatement(sql); // 把 SQL 发送给数据库进行预编译`)])])]),_(`button`,{class:`code-block-unfold-btn`})],-1),_(`p`,null,`%%优点：性能好（可复用执行计划）、安全（防 SQL 注入）%%`,-1),_(`h4`,{id:`参数`,tabindex:`-1`},[t(`参数 `),_(`a`,{class:`header-anchor`,href:`#参数`,"aria-label":`Permalink to "参数"`},`​`)],-1),_(`div`,{class:`language-`},[_(`button`,{title:`Copy code`,class:`copy`}),_(`span`,{class:`lang`}),_(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[_(`code`,{"v-pre":``},[_(`span`,{class:`line`},[_(`span`,null,`stmt.setString(1, "王大岁");`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`stmt.setString(2, "17637191904");`)])])]),_(`button`,{class:`code-block-unfold-btn`})],-1),_(`p`,null,[_(`strong`,null,[_(`code`,null,`setString(int index, String value)`)]),t(` 索引从 `),_(`strong`,null,`1`),t(` 开始`)],-1),_(`h4`,{id:`执行`,tabindex:`-1`},[t(`执行 `),_(`a`,{class:`header-anchor`,href:`#执行`,"aria-label":`Permalink to "执行"`},`​`)],-1),_(`div`,{class:`language-`},[_(`button`,{title:`Copy code`,class:`copy`}),_(`span`,{class:`lang`}),_(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[_(`code`,{"v-pre":``},[_(`span`,{class:`line`},[_(`span`,null,`rs = stmt.executeQuery();`)])])]),_(`button`,{class:`code-block-unfold-btn`})],-1),_(`h4`,{id:`遍历结果集`,tabindex:`-1`},[t(`遍历结果集 `),_(`a`,{class:`header-anchor`,href:`#遍历结果集`,"aria-label":`Permalink to "遍历结果集"`},`​`)],-1),_(`div`,{class:`language-`},[_(`button`,{title:`Copy code`,class:`copy`}),_(`span`,{class:`lang`}),_(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[_(`code`,{"v-pre":``},[_(`span`,{class:`line`},[_(`span`,null,`while (rs.next()) { ... }`)])])]),_(`button`,{class:`code-block-unfold-btn`})],-1),_(`h4`,{id:`封装emp对象`,tabindex:`-1`},[t(`封装Emp对象 `),_(`a`,{class:`header-anchor`,href:`#封装emp对象`,"aria-label":`Permalink to "封装Emp对象"`},`​`)],-1),_(`div`,{class:`language-`},[_(`button`,{title:`Copy code`,class:`copy`}),_(`span`,{class:`lang`}),_(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[_(`code`,{"v-pre":``},[_(`span`,{class:`line`},[_(`span`,null,`Emp emp = new Emp();`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`emp.setId(rs.getLong("id"));`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`emp.setEmployeeNo(rs.getString("employee_no"));`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`emp.setName(rs.getString("name"));`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`emp.setGender(rs.getInt("gender"));`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`emp.setBirthDate(rs.getObject("birth_date", LocalDate.class));`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`emp.setIdCard(rs.getString("id_card"));`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`emp.setPhone(rs.getString("phone"));`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`emp.setEmail(rs.getString("email"));`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`emp.setDepartmentId(rs.getLong("department_id"));`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`emp.setPosition(rs.getString("position"));`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`emp.setHireDate(rs.getObject("hire_date", LocalDate.class));`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`emp.setSalary(rs.getBigDecimal("salary"));`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`emp.setTerminationDate(rs.getObject("termination_date", LocalDate.class));`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`emp.setCreatedDate(rs.getObject("created_date", LocalDateTime.class));`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`emp.setUpdatedDate(rs.getObject("updated_date", LocalDateTime.class));`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`emp.setIsDeleted(rs.getInt("is_deleted"));`)])])]),_(`button`,{class:`code-block-unfold-btn`})],-1),_(`hr`,null,null,-1),_(`blockquote`,null,[_(`p`,null,`Emp类 添加 @Data // 自动添加get set 方法 @AllArgsConstructor // 自动添加全参构造 @NoArgsConstructor // 自动添加无参构造`)],-1),_(`div`,{class:`language-`},[_(`button`,{title:`Copy code`,class:`copy`}),_(`span`,{class:`lang`}),_(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[_(`code`,{"v-pre":``},[_(`span`,{class:`line`},[_(`span`,null,`@Data`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`@AllArgsConstructor`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`@NoArgsConstructor`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`public class Emp {`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    /** 主键 */`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    private Long id;`)]),t(`
`),_(`span`,{class:`line`},[_(`span`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    /** 工号 */`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    private String employeeNo;`)]),t(`
`),_(`span`,{class:`line`},[_(`span`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    /** 姓名 */`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    private String name;`)]),t(`
`),_(`span`,{class:`line`},[_(`span`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    /** 性别：0-未知 1-男 2-女 */`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    private Integer gender;`)]),t(`
`),_(`span`,{class:`line`},[_(`span`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    /** 出生日期 */`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    private LocalDate birthDate;`)]),t(`
`),_(`span`,{class:`line`},[_(`span`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    /** 身份证号 */`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    private String idCard;`)]),t(`
`),_(`span`,{class:`line`},[_(`span`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    /** 手机号码 */`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    private String phone;`)]),t(`
`),_(`span`,{class:`line`},[_(`span`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    /** 邮箱 */`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    private String email;`)]),t(`
`),_(`span`,{class:`line`},[_(`span`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    /** 部门ID */`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    private Long departmentId;`)]),t(`
`),_(`span`,{class:`line`},[_(`span`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    /** 职位 */`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    private String position;`)]),t(`
`),_(`span`,{class:`line`},[_(`span`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    /** 入职日期 */`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    private LocalDate hireDate;`)]),t(`
`),_(`span`,{class:`line`},[_(`span`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    /** 基本工资 */`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    private BigDecimal salary;`)]),t(`
`),_(`span`,{class:`line`},[_(`span`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    /** 离职日期 */`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    private LocalDate terminationDate;`)]),t(`
`),_(`span`,{class:`line`},[_(`span`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    /** 创建时间 */`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    private LocalDateTime createdDate;`)]),t(`
`),_(`span`,{class:`line`},[_(`span`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    /** 更新时间 */`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    private LocalDateTime updatedDate;`)]),t(`
`),_(`span`,{class:`line`},[_(`span`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    /** 是否删除：0-正常 1-删除 */`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    private Integer isDeleted;`)]),t(`
`),_(`span`,{class:`line`},[_(`span`)]),t(`
`),_(`span`,{class:`line`},[_(`span`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`}`)])])]),_(`button`,{class:`code-block-unfold-btn`})],-1),_(`h3`,{id:`catch块-异常处理`,tabindex:`-1`},[t(`catch块 异常处理 `),_(`a`,{class:`header-anchor`,href:`#catch块-异常处理`,"aria-label":`Permalink to "catch块 异常处理"`},`​`)],-1),_(`div`,{class:`language-`},[_(`button`,{title:`Copy code`,class:`copy`}),_(`span`,{class:`lang`}),_(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[_(`code`,{"v-pre":``},[_(`span`,{class:`line`},[_(`span`,null,`catch (Exception e) {`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    e.printStackTrace();`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`}`)])])]),_(`button`,{class:`code-block-unfold-btn`})],-1),_(`h3`,{id:`finally-释放资源`,tabindex:`-1`},[t(`finally 释放资源 `),_(`a`,{class:`header-anchor`,href:`#finally-释放资源`,"aria-label":`Permalink to "finally 释放资源"`},`​`)],-1),_(`div`,{class:`language-`},[_(`button`,{title:`Copy code`,class:`copy`}),_(`span`,{class:`lang`}),_(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[_(`code`,{"v-pre":``},[_(`span`,{class:`line`},[_(`span`,null,`finally {`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    try {`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`        if (rs != null) rs.close();`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`        if (stmt != null) stmt.close();`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`        if (conn != null) conn.close();`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    } catch (SQLException se) {`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`        se.printStackTrace();`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`    }`)]),t(`
`),_(`span`,{class:`line`},[_(`span`,null,`}`)])])]),_(`button`,{class:`code-block-unfold-btn`})],-1)]]),main:s(()=>[e(l.$slots,`main`)]),"main-header":s(()=>[e(l.$slots,`main-header`)]),"main-header-after":s(()=>[e(l.$slots,`main-header-after`)]),"main-nav":s(()=>[e(l.$slots,`main-nav`)]),"main-content-before":s(()=>[e(l.$slots,`main-content-before`)]),"main-content":s(()=>[e(l.$slots,`main-content`)]),"main-content-after":s(()=>[e(l.$slots,`main-content-after`)]),"main-nav-before":s(()=>[e(l.$slots,`main-nav-before`)]),"main-nav-after":s(()=>[e(l.$slots,`main-nav-after`)]),comment:s(()=>[e(l.$slots,`comment`)]),footer:s(()=>[e(l.$slots,`footer`)]),aside:s(()=>[e(l.$slots,`aside`)]),"aside-custom":s(()=>[e(l.$slots,`aside-custom`)]),default:s(()=>[e(l.$slots,`default`)]),_:3},8,[`frontmatter`])}}};export{f as default};