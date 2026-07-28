/**
 * 简历配置中心
 * 所有页面展示数据统一在此维护，数据与视图分离
 */
export const resumeInfo = {
  basic: {
    name: '王博',
    job: '全栈开发',
    avatar: '/avatar.jpg', // 头像文件放入public文件夹
    intro: '软件工程本科，掌握Java、Python、Vue、C++/Qt多栈开发，具备桌面工具、GNSS协议解析、数据可视化项目实战经验，熟悉前后端主流技术栈，擅长分层架构设计与协议开发，学习能力强，具备良好工程化思维与团队协作能力。',
    phone: '184-3536-3375',
    email: '2562105152@qq.com',
    location: '山西省阳泉市',
    targetCity: '北京',
    salaryExpect: '4-9K',
    github: 'https://github.com/wb430',
  },
  skills: [
    { label: 'Java / Spring全家桶 / MyBatis', level: '精通' },
    { label: 'Python / Flask', level: '了解' },
    { label: 'HTML / CSS / JavaScript / Vue / Node.js', level: '熟悉' },
    { label: 'C++ / Qt5 / QSerialPort串口', level: '了解' },
    { label: 'Redis / SQL Server ', level: '熟悉' },
    { label: 'NTRIP / NMEA-0183协议解析', level: '了解' },
    { label: '百度地图SDK / GPS轨迹3D可视化', level: '了解' },
    { label: 'Git / Npm / MVC分层架构', level: '了解' }
  ],
  education: [
    {
      school: '中北大学',
      major: '软件工程',
      degree: '本科',
      startTime: '2023.09',
      endTime: '2027.06',
      desc: '专业基础扎实，完成各类课程实训；积极参与校园分享、社会实践与志愿服务；兼顾文体活动，获奖学金、竞赛多项荣誉，做到理论与开发实操结合。'
    }
  ],
  experience: [],
  projects: [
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