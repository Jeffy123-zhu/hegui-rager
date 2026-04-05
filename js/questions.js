// 等保检查项数据
const questions = [
    // 1. 身份鉴别
    { id: 1, category: "身份鉴别", question: "是否对登录用户进行身份标识和鉴别？", isHighRisk: true, suggestion: "实施用户名+密码的基本身份认证机制，确保每个用户有唯一标识" },
    { id: 2, category: "身份鉴别", question: "是否具有登录失败处理功能（如账户锁定）？", isHighRisk: true, suggestion: "配置登录失败5次后锁定账户30分钟，防止暴力破解" },
    { id: 3, category: "身份鉴别", question: "密码复杂度是否符合要求（长度≥8，包含数字、字母、特殊字符）？", isHighRisk: false, suggestion: "设置密码策略：最小长度8位，必须包含大小写字母、数字和特殊字符" },
    { id: 4, category: "身份鉴别", question: "是否启用双因素认证（如短信验证码、动态令牌）？", isHighRisk: true, suggestion: "在系统登录页增加短信验证码或TOTP（Google Authenticator）二次验证" },
    { id: 5, category: "身份鉴别", question: "是否定期强制用户修改密码（建议90天）？", isHighRisk: false, suggestion: "配置密码过期策略，每90天强制用户更换密码，且不能与历史5次密码重复" },
    
    // 2. 访问控制
    { id: 6, category: "访问控制", question: "是否启用基于角色的访问控制（RBAC）？", isHighRisk: true, suggestion: "实施RBAC权限模型，按岗位分配角色（管理员、操作员、审计员等）" },
    { id: 7, category: "访问控制", question: "是否遵循最小权限原则分配用户权限？", isHighRisk: true, suggestion: "审查所有用户权限，确保仅授予完成工作所需的最小权限集" },
    { id: 8, category: "访问控制", question: "是否对重要操作进行授权审批？", isHighRisk: false, suggestion: "对敏感操作（删除数据、修改配置）增加审批流程或二次确认" },
    { id: 9, category: "访问控制", question: "是否定期审查用户权限（建议每季度）？", isHighRisk: false, suggestion: "建立季度权限审查机制，清理离职人员账号和过期权限" },
    { id: 10, category: "访问控制", question: "是否限制默认账户和共享账户的使用？", isHighRisk: true, suggestion: "禁用或删除默认账户（如admin、root），禁止多人共用同一账号" },
    
    // 3. 安全审计
    { id: 11, category: "安全审计", question: "是否启用安全审计功能记录用户操作？", isHighRisk: true, suggestion: "部署日志审计系统（如ELK、Splunk或云服务商日志服务）" },
    { id: 12, category: "安全审计", question: "审计记录是否包含日期、时间、用户、事件类型等要素？", isHighRisk: true, suggestion: "确保日志格式包含：时间戳、用户ID、操作类型、IP地址、操作结果" },
    { id: 13, category: "安全审计", question: "审计记录保存时间是否≥6个月？", isHighRisk: true, suggestion: "配置日志保存周期≥180天，三级系统建议保存1年以上" },
    { id: 14, category: "安全审计", question: "是否对审计记录进行保护防止篡改？", isHighRisk: false, suggestion: "使用只读存储或区块链技术保护日志完整性，定期备份审计日志" },
    { id: 15, category: "安全审计", question: "是否定期分析审计记录发现异常行为？", isHighRisk: false, suggestion: "配置日志告警规则，对异常登录、批量操作等行为实时告警" },
    
    // 4. 入侵防范
    { id: 16, category: "入侵防范", question: "是否部署防火墙限制网络访问？", isHighRisk: true, suggestion: "配置防火墙规则，仅开放必要端口，限制来源IP白名单" },
    { id: 17, category: "入侵防范", question: "是否部署入侵检测/防御系统（IDS/IPS）？", isHighRisk: true, suggestion: "部署开源IDS（如Suricata）或使用云WAF服务" },
    { id: 18, category: "入侵防范", question: "是否定期进行漏洞扫描（建议每季度）？", isHighRisk: true, suggestion: "使用OpenVAS、AWVS或云安全中心每季度扫描一次，记录扫描报告" },
    { id: 19, category: "入侵防范", question: "是否及时修补系统和应用漏洞？", isHighRisk: true, suggestion: "建立补丁管理流程，高危漏洞7天内修复，中危漏洞30天内修复" },
    { id: 20, category: "入侵防范", question: "是否对恶意代码进行防范（如部署杀毒软件）？", isHighRisk: false, suggestion: "在服务器和终端部署杀毒软件，配置实时监控和定期全盘扫描" },
    
    // 5. 数据完整性
    { id: 21, category: "数据完整性", question: "是否采用校验技术保证数据传输完整性？", isHighRisk: false, suggestion: "使用HTTPS协议传输数据，启用TLS 1.2以上版本" },
    { id: 22, category: "数据完整性", question: "是否采用校验技术保证数据存储完整性？", isHighRisk: false, suggestion: "对重要数据计算MD5/SHA256哈希值，定期校验数据完整性" },
    { id: 23, category: "数据完整性", question: "是否对重要数据进行数字签名？", isHighRisk: false, suggestion: "对关键业务数据（如合同、订单）使用数字签名技术" },
    
    // 6. 数据保密性
    { id: 24, category: "数据保密性", question: "是否对敏感数据进行加密存储？", isHighRisk: true, suggestion: "对密码、身份证号、银行卡号等敏感字段使用AES-256加密存储" },
    { id: 25, category: "数据保密性", question: "是否对网络传输数据进行加密？", isHighRisk: true, suggestion: "全站启用HTTPS，配置SSL证书，禁用HTTP明文传输" },
    { id: 26, category: "数据保密性", question: "是否对密码采用不可逆加密算法？", isHighRisk: true, suggestion: "使用bcrypt、PBKDF2或Argon2算法存储密码，禁用MD5/SHA1" },
    { id: 27, category: "数据保密性", question: "是否对密钥进行安全管理？", isHighRisk: false, suggestion: "使用密钥管理服务（KMS）或硬件加密机管理密钥，定期轮换密钥" },
    
    // 7. 数据备份恢复
    { id: 28, category: "数据备份恢复", question: "是否制定数据备份策略？", isHighRisk: true, suggestion: "制定备份策略：每日增量备份+每周全量备份" },
    { id: 29, category: "数据备份恢复", question: "是否定期进行数据备份？", isHighRisk: true, suggestion: "配置自动备份任务，备份文件存储到异地对象存储（如OSS、S3）" },
    { id: 30, category: "数据备份恢复", question: "备份数据是否存储在不同位置？", isHighRisk: false, suggestion: "实施3-2-1备份原则：3份副本、2种介质、1份异地" },
    { id: 31, category: "数据备份恢复", question: "是否定期测试数据恢复能力？", isHighRisk: false, suggestion: "每季度进行一次数据恢复演练，验证备份可用性" },
    { id: 32, category: "数据备份恢复", question: "是否对备份数据进行加密保护？", isHighRisk: false, suggestion: "对备份文件进行加密后再上传到存储系统" },
    
    // 8. 剩余信息保护
    { id: 33, category: "剩余信息保护", question: "是否在释放资源前清除敏感信息？", isHighRisk: false, suggestion: "在内存、磁盘释放前覆写敏感数据，使用安全删除工具" },
    { id: 34, category: "剩余信息保护", question: "是否对废弃存储介质进行数据清除？", isHighRisk: false, suggestion: "报废硬盘前使用专业工具多次覆写，或物理销毁" },
    
    // 9. 个人信息保护
    { id: 35, category: "个人信息保护", question: "是否制定个人信息保护制度？", isHighRisk: true, suggestion: "制定《个人信息保护管理制度》，明确收集、使用、存储规范" },
    { id: 36, category: "个人信息保护", question: "是否在收集个人信息前获得用户授权？", isHighRisk: true, suggestion: "在用户注册/使用前展示隐私政策，获取明确同意" },
    { id: 37, category: "个人信息保护", question: "是否遵循最小必要原则收集个人信息？", isHighRisk: false, suggestion: "仅收集业务必需的个人信息，避免过度收集" },
    { id: 38, category: "个人信息保护", question: "是否提供个人信息查询、更正、删除功能？", isHighRisk: false, suggestion: "在系统中提供用户自助查询、修改、注销个人信息的功能" },
    { id: 39, category: "个人信息保护", question: "是否对个人信息进行去标识化或匿名化处理？", isHighRisk: false, suggestion: "在数据分析、展示时对姓名、手机号等进行脱敏处理" },
    { id: 40, category: "个人信息保护", question: "是否建立个人信息泄露应急响应机制？", isHighRisk: true, suggestion: "制定数据泄露应急预案，72小时内通知用户和监管部门" },
    { id: 41, category: "个人信息保护", question: "是否对第三方共享个人信息进行管理？", isHighRisk: false, suggestion: "与第三方签订数据保护协议，明确数据使用范围和安全责任" },
    { id: 42, category: "个人信息保护", question: "是否定期开展个人信息保护培训？", isHighRisk: false, suggestion: "每年组织员工进行个人信息保护和数据安全培训" },
    { id: 43, category: "个人信息保护", question: "是否指定个人信息保护负责人？", isHighRisk: false, suggestion: "指定专人负责个人信息保护工作，明确职责和联系方式" }
];

// 按类别分组
const categories = [...new Set(questions.map(q => q.category))];
