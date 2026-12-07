'use strict';
'require baseclass';

var ENGLISH = {
	'自动': 'Auto', '手机': 'Phone', '笔记本': 'Laptop', '台式机': 'Desktop', '平板': 'Tablet', '电视': 'TV', '路由/AP': 'Router/AP', '音箱': 'Speaker', '游戏机': 'Game console', '摄像头': 'Camera', '打印机': 'Printer', '空调家电': 'Appliances', '容器/VM': 'Container/VM', '智能家居': 'Smart home',
	'全部设备': 'All devices', '设备': 'Device', '设备名称': 'Device name', '设备图标': 'Device icon', '在线': 'Online', '离线': 'Offline', '已连接': 'Connected', '未连接': 'Disconnected', '未插入设备': 'No device attached', '搜索设备名、IP 或端口…': 'Search device name, IP, or port…', '查看该设备连接': 'View device connections', '刷新': 'Refresh', '网络接口': 'Network interfaces', '防火墙': 'Firewall', '系统日志': 'System log', '软件包': 'Software', '重启路由器': 'Reboot router', '路由器状态': 'Router status', '暂无已发现设备': 'No devices found', '正在读取路由器数据…': 'Loading router data…', '使用国内加速镜像（ghfast.top，失败自动切换直连）': 'Use the accelerated mirror (ghfast.top; falls back to direct connection)',
	'自动识别（默认）': 'Detect automatically (default)', '自动识别（推荐：支持单/多 WAN 与旁路由）': 'Detect automatically (recommended; supports single/multiple WAN and bypass routers)', '留空自动读取系统固件名（如 OpenWrt / ImmortalWrt）': 'Leave blank to use the firmware name (for example, OpenWrt / ImmortalWrt)', '已暂停自动刷新': 'Auto refresh paused', '每 3 秒自动刷新': 'Refreshes every 3 seconds', '近 7 天按日统计已开启，随流量自动累积': 'Daily totals for the last 7 days are accumulating automatically', '今日按小时统计已启动，随家庭流量自动累积': 'Hourly totals for today are accumulating automatically', '近 7 天统计已启动，随家庭流量自动累积': 'Totals for the last 7 days are accumulating automatically', '近期曾在线': 'Seen recently', '刚刚离线': 'Just went offline', '未提供温度': 'Temperature unavailable', '未知协议': 'Unknown protocol', 'PPPoE 拨号': 'PPPoE', 'DHCP 动态': 'DHCP', '静态 IP': 'Static IP', '基础模式 · 20 MHz': 'Legacy mode · 20 MHz', '未检测到 nlbwmon 或内核 conntrack 流量计数，单设备流量暂不可用。': 'Neither nlbwmon nor kernel conntrack accounting is available; per-device traffic is unavailable.',
	'输入自定义名称（留空恢复默认）': 'Enter a custom name (leave blank to restore the default)', '有线': 'Wired', '自动识别单/多 WAN，旁路由自动回退到 LAN，也可手动指定接口。': 'Detect single or multiple WANs automatically. Bypass routers fall back to LAN; you can also select an interface.', '检测结果已过期，请重新检测': 'Result expired; run the test again', '拥有公网 IPv4': 'Public IPv4 address', '上游可能还有一层 NAT': 'There may be another NAT layer upstream', '公网 IPv4 结果无法确认': 'Could not confirm public IPv4 status', 'LAN 未连接': 'LAN disconnected', 'LAN 已连接': 'LAN connected', '网络正常': 'Network is healthy', 'WAN 未连接': 'WAN disconnected', '旁路由 · 已联网': 'Bypass router · Connected', 'LAN 接入': 'LAN uplink', '上游 NAT': 'Upstream NAT', 'NAT 类型': 'NAT type',
	'状态': 'Status', '无线信号': 'Wi-Fi signal', '速率按 30 秒周期估算，受硬件加速影响': 'Rates are estimated over 30-second intervals and may be affected by hardware offloading', '下载': 'Download', '上传': 'Upload', '今日': 'Today', '第 ': 'Day ', '天': 'days', '今日全家庭每小时上下行流量': 'Hourly household download and upload traffic today', '最近 7 天全家庭每日上下行流量': 'Daily household download and upload traffic over the last 7 days', '全家合计': 'Household total', '正在采集真实流量…': 'Collecting traffic data…', '发现新版本': 'New version available', '关闭': 'Close', '或通过 SSH 手动升级：': 'Or upgrade manually over SSH:', '复制': 'Copy', '忽略此版本': 'Ignore this version', '发布页 ↗': 'Release page ↗', '立即在线升级': 'Upgrade online now', '正在执行在线升级…': 'Upgrading online…', '升级中…': 'Upgrading…', '立即刷新页面': 'Refresh page now', '重试在线升级': 'Retry online upgrade', '正在启动后台升级任务…': 'Starting the background upgrade…', '无法启动在线升级': 'Could not start online upgrade', '启动失败：': 'Startup failed:', '已复制 ✓': 'Copied ✓', '请手动复制': 'Please copy manually', '包含界面优化与问题修复，建议升级到最新版本。': 'Includes interface improvements and bug fixes. Updating to the latest version is recommended.',
	'例如：wan1,wan2 或 eth0 对应接口名': 'For example: wan1,wan2 or an interface name such as eth0', '左侧边栏（默认，支持 68px 折叠图标栏）': 'Sidebar (default; supports a 68px collapsed icon bar)', '顶部导航栏（桌面端横排菜单，正文全宽展示）': 'Top navigation (horizontal desktop menu with full-width content)', '双列并排（默认，紧凑单行）': 'Side by side (default; compact)', '纵向对齐（与 CPU / 内存 / 存储等宽对齐）': 'Stacked (aligned with CPU, memory, and storage)', '必应每日 4K 风景（默认）': 'Daily Bing 4K landscape (default)', '本地目录轮播（/www/luci-static/maofan/background/）': 'Rotate local images (/www/luci-static/maofan/background/)', '内置纯流体渐变（零网络请求）': 'Built-in fluid gradients (no network requests)', '开启静默版本更新提醒（每 24 小时检查一次）': 'Enable silent update checks (every 24 hours)', '监控上联接口': 'Monitor uplink interface', '导航栏位置': 'Navigation layout', '温度显示方式': 'Temperature layout', '自定义品牌标题': 'Custom brand title', '登录页壁纸模式': 'Login page wallpaper', '查看 MaoFan 主题 GitHub 项目主页': 'View the MaoFan project on GitHub', 'GitHub 项目主页': 'GitHub project', '为爱发电 · 请作者喝杯咖啡': 'Support development · Buy the author a coffee', '赞赏支持': 'Donate', '检查更新': 'Check for updates', '取消': 'Cancel', '保存并应用': 'Save and apply', '检查中…': 'Checking…', '未能解析版本信息': 'Could not parse version information', '当前已是最新版本 v': 'Already up to date: v', '检查更新失败，请确认外网连接后重试': 'Update check failed. Check your internet connection and try again.', '在线': 'Online', '无法请求更新源': 'Could not reach the update source', '查看新版本更新说明': 'View release notes', '重启路由器': 'Reboot router', '网络检测中': 'Checking network', '下载速率': 'Download rate', '上传速率': 'Upload rate', '连接数': 'Connections', '查看明细 ›': 'View details ›', '重新检测 NAT 类型': 'Retest NAT type', '尚未检测': 'Not tested', '测 NAT ↗': 'Test NAT ↗', '前往 mao.fan/mynat 在线检测 NAT 类型': 'Go to mao.fan/mynat to test NAT type online', '物理接口': 'Physical ports', '实时流量': 'Live traffic', '15 分钟': '15 minutes', '7 天': '7 days', '公网 IPv4': 'Public IPv4', '默认网关': 'Default gateway', '网关延迟': 'Gateway latency', 'DNS 服务器': 'DNS server', '上网信息': 'Internet status', '客户端': 'Clients', '接入方式': 'Connection type', '最后在线': 'Last seen', '今日流量': 'Today’s traffic', '本月': 'This month', '暂无已发现设备': 'No devices found', '本次会话不再提示': 'Do not show again this session', '关闭提示': 'Dismiss notice', '内存': 'Memory', '存储': 'Storage', '温度': 'Temperature', '管理 ›': 'Manage ›', '无线网络': 'Wireless network', '常用入口': 'Quick links', '上次接入': 'Last connected', '历史记录': 'History', '收起列表': 'Collapse list', '展开全部': 'Show all', '全双工': 'Full duplex', '半双工': 'Half duplex', '信道': 'Channel', '无加密': 'Open', '双 WAN 正常': 'Dual WAN healthy', '多 WAN 正常（': 'Multi-WAN healthy (', 'WAN 部分在线（': 'Some WAN links online (', ' 离线）': ' offline)', 'WAN 均未连接': 'All WAN links disconnected', '公网直连': 'Public internet', '无法完整判定': 'Could not determine', '检测中…': 'Testing…', '检测已过期': 'Test expired', '需在线检测': 'Online test required', '旁路由：经 LAN 口接入上游网络 · ': 'Bypass router: upstream connected through LAN · ', '上网方式：': 'Connection:', '等待首次网关延迟探测': 'Waiting for the first gateway latency check', '点击复制 IPv6 地址': 'Click to copy IPv6 address', '点击复制 IPv6 PD 前缀': 'Click to copy IPv6 PD prefix', '已复制前缀 ✓': 'Prefix copied ✓', '未获取地址': 'No address received', '暂无离线客户端记录': 'No offline client history', '暂无在线客户端': 'No online clients', '硬件流卸载': 'Hardware flow offloading', '软件卸载': 'Software flow offloading', '已开启': 'Enabled', '已关闭': 'Disabled', '未检测': 'Not detected', '硬件加速': 'Hardware acceleration', 'SFE 加速': 'SFE acceleration', '此设备未提供温度': 'Temperature unavailable',
	'已建立': 'Established', '活跃': 'Active', '等待关闭': 'Closing', '连接中': 'Connecting', '未知': 'Unknown', '极佳': 'Excellent', '良好': 'Good', '一般': 'Fair', '较弱': 'Weak', '设备近期流量趋势': 'Recent device traffic', '趋势数据积累中…': 'Collecting trend data…', '最近 7 天每日上下行流量柱状图': 'Daily download and upload traffic over the last 7 days', '合计': 'Total', '实时连接监控': 'Live connections', 'TCP 连接': 'TCP connections', 'UDP 连接': 'UDP connections', '其他协议': 'Other protocols', '连接池占用': 'Connection pool usage', '按终端聚合 · 点击筛选': 'Grouped by device · click to filter', '全部': 'All', '全部状态': 'All states', '协议': 'Protocol', '来源终端': 'Source device', '目标地址': 'Destination', '超时': 'Timeout', '流量': 'Traffic', '正在读取实时连接…': 'Loading live connections…', '继续刷新': 'Resume refresh', '暂停刷新': 'Pause refresh', '当前筛选条件下没有活跃连接': 'No active connections match these filters', '读取连接失败：': 'Failed to load connections:', '终端详情': 'Device details', '编辑名称、接入方式与图标': 'Edit name, connection type, and icon', '活跃在线': 'Active', '设备名称': 'Device name', '设备图标': 'Device icon', '本月下载': 'Downloaded this month', '本月上传': 'Uploaded this month', '本月总计': 'Total this month', '实时趋势': 'Live trend', '近 7 天': 'Last 7 days', '流量与统计': 'Traffic and usage', '连接质量': 'Connection quality', 'IPv6 地址': 'IPv6 address', '分配方式': 'Assignment', '原始主机名': 'Original hostname', '网络信息': 'Network information', '动态分配': 'Dynamic assignment', '静态 IP 分配': 'Static IP assignment', '正在读取静态 IP 配置…': 'Loading static IP configuration…', '例如 192.168.1.100': 'For example, 192.168.1.100', '可选，留空不修改': 'Optional; leave blank to keep unchanged', '指定网关': 'Gateway', '自定义 DNS': 'Custom DNS', 'DNS 服务器地址': 'DNS server addresses', '静态 IPv4 地址': 'Static IPv4 address', '主机名（可选）': 'Hostname (optional)', '取消静态绑定': 'Remove static assignment', '收起': 'Collapse', '保存并生效': 'Save and apply', '跟随默认': 'Use default', '跟随主路由（不指定）': 'Follow main router (unspecified)', '读取静态 IP 配置失败': 'Failed to load static IP configuration', '请输入有效的 IPv4 地址，例如 192.168.1.100': 'Enter a valid IPv4 address, for example 192.168.1.100', '应用中…': 'Applying…', '解绑中…': 'Removing…', '已取消静态绑定': 'Static assignment removed', '静态 IP 配置已生效': 'Static IP settings applied', '保存中…': 'Saving…', '7 天下载': 'Downloaded in 7 days', '7 天上传': 'Uploaded in 7 days', '7 天总计': 'Total in 7 days', '● 已离线': '● Offline', '● 活跃在线': '● Active', '● 休眠待机': '● Idle', '离线终端': 'Offline devices', '已连接 ': 'Connected ', 'Wi-Fi 接入': 'Wi-Fi connection', '有线接入': 'Wired connection', '已配置静态绑定': 'Static assignment configured', '无 DHCP 租约': 'No DHCP lease', '离线状态': 'Offline', 'DHCP 状态': 'DHCP status', '静态绑定': 'Static assignment', '租约有效': 'Lease active', '无活跃租约': 'No active lease', '无线连接质量': 'Wireless quality', '信号强度': 'Signal strength', '底噪 ': 'Noise floor ', '无线信号强度': 'Wi-Fi signal strength', '无线规格': 'Wireless standard', ' Mbps · 物理协商': ' Mbps · negotiated PHY rate', '物理协商速率': 'Negotiated PHY rate', '活跃连接': 'Active connections', '连接状态': 'Connection status', '接口 ': 'Interface ', 'DHCP 静态绑定': 'DHCP static assignment', 'DHCP 动态分配': 'DHCP dynamic assignment', '静态地址 / 未知': 'Static address / unknown', '较弱': 'Weak', '极佳': 'Excellent', '良好': 'Good', '今日 · ': 'Today · ', '近 7 天按日统计已开启，随流量自动累积': 'Daily totals for the last 7 days are accumulating automatically', '搜索设备名、IP 或端口…': 'Search device name, IP, or port…', '全部设备': 'All devices', '刷新': 'Refresh', '自动识别（默认）': 'Detect automatically (default)', '游戏机': 'Game console', '空调家电': 'Appliances', '智能家居': 'Smart home', '手机': 'Phone', '笔记本': 'Laptop', '平板': 'Tablet', '电视': 'TV', '音箱': 'Speaker', '摄像头': 'Camera', '打印机': 'Printer', '容器/VM': 'Container/VM', '路由/AP': 'Router/AP',
	'输入名称（留空恢复：': 'Enter a name (leave blank to restore: ', '多个地址用空格或逗号分隔，如 223.5.5.5, 119.29.29.29': 'Separate multiple addresses with spaces or commas, e.g. 223.5.5.5, 119.29.29.29', '点击复制 IPv6 地址': 'Click to copy IPv6 address', '保存': 'Save', '保存中…': 'Saving…', '取消': 'Cancel', '应用中…': 'Applying…', '解绑中…': 'Removing…', '关闭': 'Close', '趋势数据积累中…': 'Collecting trend data…', '近 7 天': 'Last 7 days', '今日 · ': 'Today · ', '共 — 条': '— entries', '共 ': 'Total ', ' 条': ' entries', '匹配 ': 'Matched ', ' 条，显示前 ': ' entries; showing first ', '共显示 ': 'Showing ', ' 条匹配连接': ' matching connections', '请输入有效的 IPv4 地址，例如 192.168.1.100': 'Enter a valid IPv4 address, e.g. 192.168.1.100', '自定义 DNS 不能为空，请填写至少一个 IPv4 地址': 'Custom DNS cannot be empty. Enter at least one IPv4 address.', '已绑定': 'Bound', '指定网关 ›': 'Select gateway ›', '无加密': 'Open', '自动识别（推荐：支持单/多 WAN 与旁路由）': 'Detect automatically (recommended; supports single/multiple WAN and bypass routers)', '实时连接监控': 'Live connections', 'TCP 连接': 'TCP connections', 'UDP 连接': 'UDP connections', '活跃会话 ': 'Active sessions ', 'ICMP / 其他': 'ICMP / Other', '全部设备': 'All devices', '当前筛选条件下没有活跃连接': 'No active connections match these filters', '「指定网关」插件当前处于全局停用状态，保存前请先前往指定网关页面启用。': 'The Gateway plugin is globally disabled. Enable it on its settings page before saving.', 'DHCP 设置 ›': 'DHCP settings ›', '点击查看实时连接明细': 'Click to view live connection details', '本次会话不再提示': 'Do not show again this session', '本月': 'This month', '最近 ': 'Last ', ' 分钟上下行流量曲线': ' minute download and upload traffic', '今日按小时统计已启动，随家庭流量自动累积': 'Hourly totals for today are accumulating automatically', '近 7 天统计已启动，随家庭流量自动累积': 'Totals for the last 7 days are accumulating automatically', '未检测到 nlbwmon 或内核 conntrack 流量计数，单设备流量暂不可用。': 'Neither nlbwmon nor kernel conntrack accounting is available; per-device traffic is unavailable.',
	'MaoFan 主题与仪表盘设置': 'MaoFan theme and dashboard settings', 'lan（强制旁路由模式）': 'lan (force bypass router mode)', '自定义多接口列表（如 wan1,wan2）…': 'Custom interface list (e.g. wan1,wan2)…', '保存失败': 'Save failed', '已保存并生效': 'Saved and applied', '，正在重新采集上联数据…': ', refreshing uplink data…', '保存失败：': 'Save failed:', '新版本 v': 'New version v', '无法开始检测：': 'Could not start check:', '重启失败：': 'Reboot failed:', '0 台已发现设备': '0 devices found', '已运行 —': 'Uptime —', 'WAN 实际接收速率': 'Actual WAN download rate', 'WAN 实际发送速率': 'Actual WAN upload rate', '在线 0': 'Online 0', '离线 0': 'Offline 0', '今日共 ': 'Today: ', '7 天共 ': '7 days: ', ' · 信号 ': ' · signal ', '客户端（共 ': 'Clients (', ' 台）': ')', '已连接 · ': 'Connected · ', 'USB 设备': 'USB device', ' 台在线客户端': ' online clients', '已运行 ': 'Uptime ', ' 离线': ' offline', '多 WAN 聚合接收速率': 'Aggregated multi-WAN download rate', '多 WAN 聚合发送速率': 'Aggregated multi-WAN upload rate', 'NAT1 · 全锥形': 'NAT1 · Full cone', 'NAT2 · 受限锥形': 'NAT2 · Restricted cone', 'NAT3 · 端口受限': 'NAT3 · Port restricted', 'NAT4 · 对称形': 'NAT4 · Symmetric', '刚刚': 'Just now', ' 分钟前': ' min ago', ' 小时前': ' hr ago', '（在线）': '(online)', '（离线）': '(offline)', '未联网': 'Not connected', '检测中': 'Testing', '在线 ': 'Online ', '离线 ': 'Offline ', 'SFE 快速转发': 'SFE fast forwarding', '，部分加速流量可能绕过内核统计，导致实时速率或单设备流量偏低/偏高。': '; some accelerated traffic may bypass kernel accounting, affecting live and per-device traffic rates.', ' (空间不足)': ' (low space)', '剩余 ': 'Free ', ' · 剩余 ': ' · free ', 'CPU 核心': 'CPU cores', 'CPU 传感器温度（健康区间 < 62℃）': 'CPU sensor temperature (healthy below 62°C)', 'Wi-Fi 射频': 'Wi-Fi radio', '无线射频芯片温度': 'Wireless radio chip temperature', '流量加速': 'Traffic acceleration', '已开启硬件流量加速（最佳性能）': 'Hardware traffic acceleration enabled (best performance)', '当前为': 'Current mode:', '（软件加速，未开启硬件加速）': '(software acceleration; hardware acceleration disabled)', '未开启硬件加速、SFE 或软件流量卸载': 'Hardware acceleration, SFE, and software flow offloading are disabled', '拥塞控制': 'Congestion control', '已启用 ': 'Enabled ', ' TCP 拥塞控制算法': ' TCP congestion control algorithm', '当前使用内核默认算法 ': 'Using the kernel default algorithm ', '，未开启 BBR': '; BBR is disabled', '全锥形 NAT 已开启': 'Full cone NAT is enabled', '全锥形 NAT 当前已关闭': 'Full cone NAT is currently disabled', '数据接口不可用': 'Data interface unavailable', '数据更新失败：': 'Data update failed:', '阿里 DNS (223.5.5.5 / 223.6.6.6)': 'AliDNS (223.5.5.5 / 223.6.6.6)', '腾讯 DNS (119.29.29.29)': 'Tencent DNS (119.29.29.29)', '最后在线：': 'Last seen:', 'DHCP 剩余 ': 'DHCP lease: ', '上次接入：': 'Last connected:', '总计': 'Total',
	'单核': 'Single-core', '双核': 'Dual-core', '四核': 'Quad-core', '六核': '6-core', '八核': '8-core', 'LAN IPv4 未连接': 'LAN IPv4 disconnected', 'WAN IPv4 未连接': 'WAN IPv4 disconnected', '尚未检测公网 IPv4': 'Public IPv4 has not been tested', 'LAN 实际接收速率': 'Actual LAN download rate', 'LAN 实际发送速率': 'Actual LAN upload rate', '旁路由': 'Bypass router', 'LAN IPv4': 'LAN IPv4', 'WAN IPv4': 'WAN IPv4', '上游': 'Upstream', '了解更多': 'Learn more',
	' 天 ': ' days ', ' 小时': ' hr', ' 小时 ': ' hr ', ' 分钟': ' min', ' 分钟前 · ': ' min ago · ', ' 小时前 · ': ' hr ago · ', '昨天 ': 'Yesterday ', ' 天前 · ': ' days ago · ', '十二核': '12-core', '十六核': '16-core', '状态 ': 'Status ', '无线信号 ': 'Wi-Fi signal ', '今日 ': 'Today ', '发布于 ': 'Published ', '（旁路由模式 · ': '(bypass router mode · ', '信道 ': 'Channel ', ' 台': ' devices', '已建立 ': 'Established ', ' · 等待关闭 ': ' · closing ', '已复制': 'Copied', 'Wi-Fi（无线 AP / Mesh）': 'Wi-Fi (wireless AP / Mesh)', '↓ 当前下载': '↓ Current download', '↑ 当前上传': '↑ Current upload', '读取失败：': 'Load failed:', '解绑失败：': 'Unbind failed:', '查看该设备连接 (': 'View device connections (', '路由器到默认网关 ': 'Router to default gateway ', ' 的 ICMP 往返延迟': ' ICMP round-trip latency', '已用 ': 'Used ', ' · 可用 ': ' · available ', ' 加速': ' acceleration', ' 默认': ' default', '暂未检测到 nlbwmon 或内核 conntrack 流量计数，单设备流量暂不可用。': 'Neither nlbwmon nor kernel conntrack accounting is available; per-device traffic is unavailable.'
};

Object.assign(ENGLISH, {
	'单核': 'Single-core', '双核': 'Dual-core', '四核': 'Quad-core', '六核': '6-core', '八核': '8-core', 'LAN IPv4 未连接': 'LAN IPv4 disconnected', 'WAN IPv4 未连接': 'WAN IPv4 disconnected', '尚未检测公网 IPv4': 'Public IPv4 has not been tested', 'LAN 实际接收速率': 'Actual LAN download rate', 'LAN 实际发送速率': 'Actual LAN upload rate', '旁路由': 'Bypass router', '有线／待识别': 'Wired / unknown', '历史记录': 'History', '本期': 'Current period', '路由器自身': 'This router', '未开启加速': 'Acceleration disabled', '软件流量卸载': 'Software flow offloading', ' 拥塞控制': ' congestion control', ' 算法': ' algorithm', '已加密': 'Encrypted', 'MAC 地址格式不正确': 'Invalid MAC address format', '缺少有效的 MAC 地址': 'A valid MAC address is required', '请求格式无效': 'Invalid request format', '请求参数无效': 'Invalid request parameters', '监控接口数量不能超过 8 个': 'No more than 8 interfaces can be monitored', '保存配置失败，请检查只读文件系统或权限': 'Could not save settings. Check the filesystem and permissions.', '保存配置失败': 'Could not save settings', '写入指定网关配置失败': 'Could not write gateway settings', '写入 DHCP 配置失败': 'Could not write DHCP settings', '同步指定网关规则失败，已恢复原配置': 'Could not sync gateway rules; the previous settings were restored', '请输入有效的 IPv4 地址（例如 192.168.1.100）': 'Enter a valid IPv4 address (for example, 192.168.1.100)', '「指定网关」插件当前已停用，请先到指定网关页面启用后再保存': 'The Gateway plugin is disabled. Enable it on its settings page before saving.', '所选网关预设不存在，请刷新后重试': 'The selected gateway preset was not found. Refresh and try again.', '无效的 DNS 模式': 'Invalid DNS mode', '该 MAC 属于多 MAC 静态租约，请前往「DHCP/DNS」页面单独调整': 'This MAC belongs to a multi-MAC static lease. Change it on the DHCP/DNS page.', '更新已有系统静态租约失败': 'Could not update the existing static lease', '无法创建指定网关规则': 'Could not create the gateway rule', '保存指定网关配置失败': 'Could not save gateway settings', '同步规则失败，已保留原配置': 'Could not sync the rules; previous settings were kept', '静态 IP 配置已生效，设备重连或租约续期后即可使用': 'Static IP settings applied. They take effect when the device reconnects or renews its lease.', '该 MAC 属于多 MAC 静态租约，请前往「DHCP/DNS」页面修改': 'This MAC belongs to a multi-MAC static lease. Change it on the DHCP/DNS page.', '无法创建 DHCP 静态租约': 'Could not create a static DHCP lease', '重载 dnsmasq 失败，已恢复原配置': 'Could not reload dnsmasq; previous settings were restored', '静态 IP 已保存并生效，设备重连或租约续期后即可使用': 'Static IP saved. It takes effect when the device reconnects or renews its lease.', '目标版本号格式不正确': 'Invalid version format', '升级任务正在进行中': 'An upgrade is already running', '启动后台升级进程失败': 'Could not start the background upgrade process', '升级进程已意外中止，请查看日志或改用 SSH 命令升级': 'Upgrade stopped unexpectedly. Check the log or upgrade over SSH.', '未找到升级脚本 /usr/libexec/maofan-upgrade.sh': 'Upgrade script not found: /usr/libexec/maofan-upgrade.sh'
});

ENGLISH['留空自动使用设备名称（路由器 hostname）'] = 'Leave blank to use the router device name (hostname)';

Object.assign(ENGLISH, {
	'有线／待识别': 'Wired / unknown', '历史记录': 'History', '本期': 'Current period', '路由器自身': 'This router', '未开启加速': 'Acceleration disabled', '软件流量卸载': 'Software flow offloading', ' 拥塞控制': ' congestion control', ' 算法': ' algorithm', '已加密': 'Encrypted', 'MAC 地址格式不正确': 'Invalid MAC address format', '缺少有效的 MAC 地址': 'A valid MAC address is required', '请求格式无效': 'Invalid request format', '请求参数无效': 'Invalid request parameters', '监控接口数量不能超过 8 个': 'No more than 8 interfaces can be monitored', '保存配置失败，请检查只读文件系统或权限': 'Could not save settings. Check the filesystem and permissions.', '保存配置失败': 'Could not save settings', '写入指定网关配置失败': 'Could not write gateway settings', '写入 DHCP 配置失败': 'Could not write DHCP settings', '同步指定网关规则失败，已恢复原配置': 'Could not sync gateway rules; the previous settings were restored', '请输入有效的 IPv4 地址（例如 192.168.1.100）': 'Enter a valid IPv4 address (for example, 192.168.1.100)', '「指定网关」插件当前已停用，请先到指定网关页面启用后再保存': 'The Gateway plugin is disabled. Enable it on its settings page before saving.', '所选网关预设不存在，请刷新后重试': 'The selected gateway preset was not found. Refresh and try again.', '无效的 DNS 模式': 'Invalid DNS mode', '该 MAC 属于多 MAC 静态租约，请前往「DHCP/DNS」页面单独调整': 'This MAC belongs to a multi-MAC static lease. Change it on the DHCP/DNS page.', '更新已有系统静态租约失败': 'Could not update the existing static lease', '无法创建指定网关规则': 'Could not create the gateway rule', '保存指定网关配置失败': 'Could not save gateway settings', '同步规则失败，已保留原配置': 'Could not sync the rules; previous settings were kept', '静态 IP 配置已生效，设备重连或租约续期后即可使用': 'Static IP settings applied. They take effect when the device reconnects or renews its lease.', '该 MAC 属于多 MAC 静态租约，请前往「DHCP/DNS」页面修改': 'This MAC belongs to a multi-MAC static lease. Change it on the DHCP/DNS page.', '无法创建 DHCP 静态租约': 'Could not create a static DHCP lease', '重载 dnsmasq 失败，已恢复原配置': 'Could not reload dnsmasq; previous settings were restored', '静态 IP 已保存并生效，设备重连或租约续期后即可使用': 'Static IP saved. It takes effect when the device reconnects or renews its lease.', '目标版本号格式不正确': 'Invalid version format', '升级任务正在进行中': 'An upgrade is already running', '启动后台升级进程失败': 'Could not start the background upgrade process', '升级进程已意外中止，请查看日志或改用 SSH 命令升级': 'Upgrade stopped unexpectedly. Check the log or upgrade over SSH.', '未找到升级脚本 /usr/libexec/maofan-upgrade.sh': 'Upgrade script not found: /usr/libexec/maofan-upgrade.sh', '无法启动系统命令': 'Could not run a system command', '已取消静态 IP 绑定，设备将恢复动态获取': 'Static IP binding removed. The device will use DHCP again.'
});

function isEnglish() {
	var lang = '';
	if (typeof document !== 'undefined') {
		lang = document.documentElement.lang || '';
		if (document.body && document.body.className)
			lang = lang || (document.body.className.match(/(?:^|\s)lang_([a-z_-]+)/i)?.[1] || '');
	}
	if (!lang && typeof L !== 'undefined' && L.env)
		lang = L.env.lang || '';
	if (!lang && typeof navigator !== 'undefined')
		lang = navigator.language || '';
	return /^en(?:[-_]|$)/i.test(lang);
}

function translate(value) {
	var s = String(value);
	if (!isEnglish())
		return s;
	if (ENGLISH[s])
		return ENGLISH[s];
	var m;
	if ((m = s.match(/^(\d+) 分钟前 · (.+)$/))) return m[1] + ' min ago · ' + m[2];
	if ((m = s.match(/^(\d+) 小时前 · (.+)$/))) return m[1] + ' hr ago · ' + m[2];
	if ((m = s.match(/^昨天 (.+)$/))) return 'Yesterday ' + m[1];
	if ((m = s.match(/^(\d+) 天前 · (.+)$/))) return m[1] + ' days ago · ' + m[2];
	if ((m = s.match(/^(\d+) 天 (\d+) 小时$/))) return m[1] + ' days ' + m[2] + ' hr';
	if ((m = s.match(/^(\d+) 小时 (\d+) 分钟$/))) return m[1] + ' hr ' + m[2] + ' min';
	if ((m = s.match(/^(\d+) 核$/))) return m[1] + '-core';
	if ((m = s.match(/^共 (\d+) 条$/))) return m[1] + ' entries';
	if ((m = s.match(/^今日共 (.+)$/))) return 'Today: ' + m[1];
	if ((m = s.match(/^7 天共 (.+)$/))) return '7 days: ' + m[1];
	if ((m = s.match(/^已运行 (.+)$/))) return 'Uptime ' + m[1];
	if ((m = s.match(/^在线 (\d+)$/))) return 'Online ' + m[1];
	if ((m = s.match(/^离线 (\d+)$/))) return 'Offline ' + m[1];
	if ((m = s.match(/^已连接 (\d+ .+)$/))) return 'Connected ' + m[1];
	if ((m = s.match(/^(\d+) 台$/))) return m[1] + ' devices';
	if ((m = s.match(/^客户端（共 (\d+) 台）$/))) return 'Clients (' + m[1] + ')';
	if ((m = s.match(/^(\d+) 台在线客户端$/))) return m[1] + ' online clients';
	if ((m = s.match(/^多 WAN 正常（(.+)）$/))) return 'Multi-WAN healthy (' + m[1] + ')';
	if ((m = s.match(/^WAN 部分在线（(.+) · (.+) 离线）$/))) return 'Some WAN links online (' + m[1] + ' · ' + m[2] + ' offline)';
	if ((m = s.match(/^已建立 (\d+) · 等待关闭 (\d+)$/))) return 'Established ' + m[1] + ' · closing ' + m[2];
	if ((m = s.match(/^已开启(.+)，部分加速流量可能绕过内核统计，导致实时速率或单设备流量偏低\/偏高。$/))) return m[1] + ' enabled; accelerated traffic may bypass kernel accounting and affect live and per-device rates.';
	if ((m = s.match(/^路由器到默认网关 (.+) 的 ICMP 往返延迟$/))) return 'ICMP round-trip latency from router to gateway ' + m[1];
	if ((m = s.match(/^接口名称不合法：(.+)$/))) return 'Invalid interface name: ' + m[1];
	if ((m = s.match(/^自定义 DNS 地址无效：(.+)$/))) return 'Invalid custom DNS address: ' + m[1];
	if ((m = s.match(/^IP (.+) 已被静态租约「(.+)」占用$/))) return 'IP ' + m[1] + ' is already used by static lease “' + m[2] + '”';
	if ((m = s.match(/^IP (.+) 已被指定网关规则「(.+)」占用$/))) return 'IP ' + m[1] + ' is already used by gateway rule “' + m[2] + '”';
	if ((m = s.match(/^今日 · (.+)$/))) return 'Today · ' + m[1];
	if ((m = s.match(/^最近 (\d+) 分钟上下行流量曲线$/))) return 'Download and upload traffic over the last ' + m[1] + ' minutes';
	if ((m = s.match(/^保存失败：(.+)$/))) return 'Save failed: ' + m[1];
	if ((m = s.match(/^读取失败：(.+)$/))) return 'Load failed: ' + m[1];
	if ((m = s.match(/^解绑失败：(.+)$/))) return 'Unbind failed: ' + m[1];
	if ((m = s.match(/^数据更新失败：(.+)$/))) return 'Data update failed: ' + m[1];
	if ((m = s.match(/^今日流量$/))) return 'Today’s traffic';
	if ((m = s.match(/^(.+)流量$/)) && ENGLISH[m[1]]) return ENGLISH[m[1]] + ' traffic';
	return s;
}

function public4(ip) {
	if (typeof ip !== 'string' || !/^\d+\.\d+\.\d+\.\d+$/.test(ip))
		return false;
	var a = ip.split('.').map(Number);
	if (a.some(function(n) { return n > 255; }))
		return false;
	var n = ((a[0] * 16777216) + (a[1] * 65536) + (a[2] * 256) + a[3]) >>> 0;
	var reserved = [
		[0, 8],
		[0x0a000000, 8],
		[0x64400000, 10],
		[0x7f000000, 8],
		[0xa9fe0000, 16],
		[0xac100000, 12],
		[0xc0000000, 24],
		[0xc0000200, 24],
		[0xc0586300, 24],
		[0xc0a80000, 16],
		[0xc6120000, 15],
		[0xc6336400, 24],
		[0xcb007100, 24],
		[0xe0000000, 3]
	];
	return !reserved.some(function(r) {
		return (n >>> (32 - r[1])) === (r[0] >>> (32 - r[1]));
	});
}

function ipStatus(wan, nat, now) {
	var name = wan && wan.role === 'lan' ? 'LAN' : 'WAN';
	if (!wan || !wan.up || !wan.ip)
		return { kind: 'muted', text: name + ' IPv4 未连接' };
	if (!nat || !nat.public_ip)
		return { kind: 'muted', text: '尚未检测公网 IPv4' };
	if (nat.wan_ip !== wan.ip || nat.device !== wan.device || now - nat.time > 86400)
		return { kind: 'muted', text: '检测结果已过期，请重新检测' };
	if (wan.ip === nat.public_ip && public4(wan.ip))
		return { kind: 'ok', text: '拥有公网 IPv4' };
	if (wan.ip !== nat.public_ip && public4(nat.public_ip))
		return { kind: 'warn', text: '上游可能还有一层 NAT' };
	return { kind: 'muted', text: '公网 IPv4 结果无法确认' };
}

// A bypass router (旁路由) has no WAN link; the LAN interface carries the
// uplink instead. Keep every WAN-labelled string in one place so the
// dashboard can follow the effective uplink role.
function uplink(wan) {
	var w = wan || {};
	var role = w.role === 'lan' ? 'lan' : 'wan';
	var bypass = role === 'lan' && !!w.bypass;
	var name = role === 'lan' ? 'LAN' : 'WAN';
	var up = !!w.up;
	return {
		role: role,
		bypass: bypass,
		up: up,
		name: name,
		status: up
			? (bypass ? '旁路由 · 已联网' : (role === 'lan' ? 'LAN 已连接' : '网络正常'))
			: (role === 'lan' ? 'LAN 未连接' : 'WAN 未连接'),
		rxNote: name + ' 实际接收速率',
		txNote: name + ' 实际发送速率',
		ipLabel: name + ' IPv4',
		proto: bypass ? '旁路由' : (role === 'lan' ? 'LAN 接入' : null),
		natTitle: bypass ? '上游 NAT' : 'NAT 类型',
		natNote: bypass ? '上游' : 'WAN 口'
	};
}

function delta(now, before, seconds, maxWindow) {
	var limit = maxWindow == null ? 35 : maxWindow;
	if (!Number.isFinite(now) || !Number.isFinite(before) || seconds <= 0 || seconds > limit || now < before)
		return null;
	return (now - before) / seconds;
}

function cpu(now, before) {
	if (!now || !before || now.length !== before.length)
		return null;
	var d = now.map(function(v, i) { return v - before[i]; });
	if (d.some(function(v) { return v < 0; }))
		return null;
	var total = d.slice(0, 8).reduce(function(a, b) { return a + b; }, 0);
	return total > 0 ? 100 * (1 - (d[3] + (d[4] || 0)) / total) : null;
}

function normalizeSample(pt) {
	if (Array.isArray(pt) && pt.length >= 3) {
		var t = Number(pt[0]);
		var rx = pt[1] == null ? null : Number(pt[1]);
		var tx = pt[2] == null ? null : Number(pt[2]);
		if (!Number.isFinite(t))
			return null;
		return {
			time: t,
			rx: Number.isFinite(rx) ? rx : null,
			tx: Number.isFinite(tx) ? tx : null
		};
	}
	if (pt && typeof pt === 'object' && Number.isFinite(Number(pt.time))) {
		return {
			time: Number(pt.time),
			rx: pt.rx == null || !Number.isFinite(Number(pt.rx)) ? null : Number(pt.rx),
			tx: pt.tx == null || !Number.isFinite(Number(pt.tx)) ? null : Number(pt.tx)
		};
	}
	return null;
}

function mergeHistory(existing, incoming, now, maxAge) {
	var age = maxAge == null ? 900 : maxAge;
	var cutoff = now - age;
	var byTime = Object.create(null);

	(existing || []).forEach(function(item) {
		var s = normalizeSample(item);
		if (s && s.time >= cutoff && s.time <= now + 10)
			byTime[s.time] = s;
	});

	(incoming || []).forEach(function(item) {
		var s = normalizeSample(item);
		if (s && s.time >= cutoff && s.time <= now + 10)
			byTime[s.time] = s;
	});

	return Object.keys(byTime)
		.map(Number)
		.sort(function(a, b) { return a - b; })
		.map(function(k) { return byTime[k]; });
}

function rateParts(v) {
	if (v == null || !Number.isFinite(v))
		return { num: '—', unit: '' };
	var n = v * 8;
	if (n >= 1e9)
		return { num: (n / 1e9).toFixed(2), unit: 'Gbps' };
	if (n >= 1e6)
		return { num: (n / 1e6).toFixed(1), unit: 'Mbps' };
	if (n >= 1e3)
		return { num: (n / 1e3).toFixed(0), unit: 'Kbps' };
	return { num: n.toFixed(0), unit: 'bps' };
}

function rate(v) {
	var p = rateParts(v);
	return p.unit ? (p.num + ' ' + p.unit) : p.num;
}

function bytes(v) {
	if (v == null || !Number.isFinite(v))
		return '—';
	if (v >= 1073741824)
		return (v / 1073741824).toFixed(1) + ' GB';
	if (v >= 1048576)
		return (v / 1048576).toFixed(1) + ' MB';
	return (v / 1024).toFixed(0) + ' KB';
}

function parseVersion(v) {
	if (typeof v !== 'string')
		return null;
	var m = v.trim().match(/^v?(\d+)(?:\.(\d+))?(?:\.(\d+))?(?:-r?(\d+))?/i);
	if (!m)
		return null;
	return [
		Number(m[1] || 0),
		Number(m[2] || 0),
		Number(m[3] || 0),
		Number(m[4] || 0)
	];
}

function compareVersion(a, b) {
	var pa = parseVersion(a);
	var pb = parseVersion(b);
	if (!pa || !pb)
		return 0;
	for (var i = 0; i < 4; i++) {
		if (pa[i] !== pb[i])
			return pa[i] > pb[i] ? 1 : -1;
	}
	return 0;
}

function summarizeWans(wans, fallbackWan) {
	var list = Array.isArray(wans) && wans.length
		? wans
		: (fallbackWan ? [fallbackWan] : []);
	var online = 0;
	var offlineNames = [];
	var primary = null;
	list.forEach(function(w) {
		if (!w)
			return;
		if (w.up) {
			online++;
			if (!primary)
				primary = w;
		} else {
			offlineNames.push(w.label || w.name || 'WAN');
		}
	});
	if (!primary && list.length)
		primary = list[0];
	var total = list.length;
	var state = 'down';
	if (online > 0)
		state = (total > 1 && online < total) ? 'partial' : 'ok';
	return {
		list: list,
		total: total,
		online: online,
		offlineNames: offlineNames,
		state: state,
		primary: primary
	};
}

function pickActiveWan(wans, selectedName, fallbackWan) {
	var list = Array.isArray(wans) && wans.length
		? wans
		: (fallbackWan ? [fallbackWan] : []);
	if (!list.length)
		return fallbackWan || null;
	if (selectedName) {
		for (var i = 0; i < list.length; i++) {
			if (list[i] && list[i].name === selectedName)
				return list[i];
		}
	}
	for (var j = 0; j < list.length; j++) {
		if (list[j] && list[j].up)
			return list[j];
	}
	return list[0];
}

return baseclass.extend({
	public4: public4,
	translate: translate,
	ipStatus: ipStatus,
	uplink: uplink,
	delta: delta,
	cpu: cpu,
	mergeHistory: mergeHistory,
	rateParts: rateParts,
	rate: rate,
	bytes: bytes,
	compareVersion: compareVersion,
	summarizeWans: summarizeWans,
	pickActiveWan: pickActiveWan
});
