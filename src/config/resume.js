/**
 * 简历配置中心
 * 所有页面展示数据统一在此维护，数据与视图分离
 */
export const resumeInfo = {
  basic: {
    name: '王博',
    job: '全栈开发',
    avatar: 'avatar.jpg', 
    intro: '软件工程本科，掌握Java、Python、Vue、React、C++/Qt多栈开发。正在企业实习，参与CloudNest-Platform机器人云平台（React 19 + FastAPI）全栈开发，负责用户/部门/角色权限、厂商对接、日志管理等模块；另有Three.js卫星数据可视化、GNSS协议解析、桌面工具等项目实战经验，熟悉前后端主流技术栈，擅长分层架构设计与协议开发，学习能力强，具备良好工程化思维与团队协作能力。',
    phone: '184-3536-3375',
    email: '2562105152@qq.com',
    location: '山西省阳泉市',
    targetCity: '北京',
    salaryExpect: '4-9K',
    github: 'https://github.com/wb430',
  },
  skills: [
    { label: 'Java / Spring全家桶 / MyBatis', level: '精通' },
    { label: 'React 19 / Hooks / Vite', level: '熟悉' },
    { label: 'Python / FastAPI / Flask', level: '熟悉' },
    { label: 'HTML / CSS / JavaScript / TypeScript / Vue3 / Node.js', level: '熟悉' },
    { label: 'Three.js / ECharts / Element-Plus 数据可视化', level: '熟悉' },
    { label: 'C++ / Qt5 / QSerialPort串口', level: '了解' },
    { label: 'MySQL / Redis / SQL Server', level: '熟悉' },
    { label: 'RBAC权限体系 / BFF转发层 / RESTful接口设计', level: '熟悉' },
    { label: 'NTRIP / NMEA-0183协议解析', level: '了解' },
    { label: 'Git / GitHub Actions / MVC分层架构', level: '熟悉' }
  ],
  education: [
    {
      school: '中北大学',
      major: '软件工程',
      degree: '本科',
      startTime: '2023.09',
      endTime: '2027.09',
      desc: '专业基础扎实，完成各类课程实训；积极参与校园分享、社会实践与志愿服务；兼顾文体活动，获奖学金、竞赛多项荣誉，做到理论与开发实操结合。'
    }
  ],
  experience: [
    {
      company: '北京云栖处智能机器人有限公司 · CloudNest-Platform 机器人云平台',
      position: '全栈开发实习生 · React 19 + Vite + FastAPI',
      startTime: '2026.11.09',
      endTime: '至今',
      content: [
        '参与机器人云平台全栈开发，平台采用BFF转发架构：前端React 19纯JS，后端FastAPI负责鉴权、参数校验、敏感信息脱敏与上游平台接口编排，本地不落库；',
        '负责组织权限域：用户管理（详情/编辑弹窗、增员、删除、搜索扩展、状态开关、手机号唯一性校验）、部门管理（可搜索下拉、成员调动）、角色权限（角色数据源迁移、权限树授权、菜单管理接入），实现前后端双重校验与越权收敛；',
        '抽取usePermission自定义Hook与用户表单公共组件，统一提交Hook与弹窗外壳，消除多弹窗重复代码，提升组件复用率；',
        '负责厂商对接模块：厂商台账、厂商账户、账户授权、设备同步与私有能力白名单四个Tab全栈落地，后端完成校验/脱敏/业务编排，并编写400+行单元测试覆盖权限边界与参数校验；',
        '负责日志管理模块：操作日志、登录日志、在线用户只读查询（筛选/分页/详情弹窗），抽取QueryFilterCard公共筛选组件供三处页面复用；完成用户-厂商-设备绑定、关于模块、用户表格可视区等功能；',
        '实习期间累计完成30+个开发任务，沉淀任务教程与问题复盘文档30余篇，形成接口契约核对、控制台定位白屏、数据结构先行验证等排查方法论。'
      ]
    }
  ],
  projects: [
    {
      name: 'Vue3 + Three.js 卫星可视化平台（3Dspace）',
      time: '2026.09 - 2026.10',
      tech: 'Vue3、TypeScript、Three.js、satellite.js、GitHub Actions/Pages',
      content: [
        '独立开发3D卫星+近地天体可视化平台：Three.js渲染地球与卫星轨道，SGP4模型推算卫星实时位置，展示卫星列表、ISS位置与近地天体数据；',
        '对接Celestrak TLE、NASA等外部接口，设计本地缓存（2小时过期）+接口重试+数据快照兜底的多级加载策略，解决外部接口不稳定导致的列表空白问题；',
        '已通过GitHub Actions自动部署上线：https://wb430.github.io/3Dspace/ ，推送main分支自动发布，并修复SPA子路由刷新404问题。'
      ]
    },
    {
      name: '个人学习计时器与效率分析软件',
      time: '2025.05 - 2025.07',
      tech: 'Java 17、Swing、CSV持久化、MVC分层架构',
      content: [
        '面向学生开发桌面学习管理工具，实现计时、分心检测、多维度数据统计、学习报告完整流程；',
        '采用Model/Service/View/Util四层分层架构，界面与业务解耦，使用CardLayout做多面板切换；',
        '监听窗口焦点实现自动分心判定，自定义阈值，实时统计专注度并记录分心事件；',
        '封装DAO层实现CSV本地数据持久化，完成学习会话、分心记录增删查与周/月度数据聚合；',
        '学习报告模块统计时长、科目占比、专注度趋势，项目完整通过答辩验收。'
      ]
    },
    {
      name: '基于Qt的NTRIP协议栈GNSS桌面工具',
      time: '2026.04 - 2026.05',
      tech: 'C++、Qt5、QTcp网络、QSerialPort、NTRIP1.0、信号与槽',
      content: [
        '面向RTK高精度定位场景，集成NTRIP转发服务、数据源上传、差分接收三大模块；',
        '从零实现NTRIP协议栈，完成Caster/Server/Client模块，处理握手、挂载点、并发广播、连接管理；',
        '信号槽分离UI与业务逻辑，Qt Designer制作可视化面板，监控连接状态、日志、数据导出；',
        '串口采集并解析NMEA协议（GPGGA/GPRMC等），提取坐标、卫星数量等定位信息；',
        '解决TCP粘包、串口硬件适配、网络稳定性问题，单程序一站式部署差分服务，调试效率大幅提升。'
      ]
    },
    {
      name: '静态个人简历网站（本项目）',
      time: '2026.07',
      tech: 'Vue3 + Vite + UnoCSS',
      content: [
        '基于Vue3开发响应式简历展示网站，同时适配PC端与移动端；',
        '简历数据配置化管理，修改信息无需改动页面代码；',
        '纯静态打包，支持Vercel/GitHub Pages/云OSS一键部署。'
      ]
    }
  ],
  certificates: [
    '大学英语四级(CET-4)',
    '软件设计师'
  ],
  honors: [
    '国家安全主题视频创意大赛一等奖',
    '校篮球比赛一等奖',
    '班级篮球比赛三等奖',
    '院级三等奖学金'
  ],
  selfEval: [
    '专业能力：软件工程专业基础扎实，可将理论落地实际开发，熟练运用多技术栈完成项目；',
    '学习能力：踏实自律，主动钻研新技术，持续拓展前后端、协议开发相关知识；',
    '综合素质：具备团队协作意识，善于沟通，虚心接纳建议；擅长复盘总结，能高效完成开发任务，责任心强。'
  ]
}