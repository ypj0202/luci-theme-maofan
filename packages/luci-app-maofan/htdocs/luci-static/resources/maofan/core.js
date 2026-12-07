'use strict';
'require baseclass';

var ENGLISH = {
	'自动': 'Auto', '手机': 'Phone', '笔记本': 'Laptop', '台式机': 'Desktop', '平板': 'Tablet', '电视': 'TV', '路由/AP': 'Router/AP', '音箱': 'Speaker', '游戏机': 'Game console', '摄像头': 'Camera', '打印机': 'Printer', '空调家电': 'Appliances', '容器/VM': 'Container/VM', '智能家居': 'Smart home',
	'全部设备': 'All devices', '设备': 'Device', '设备名称': 'Device name', '设备图标': 'Device icon', '在线': 'Online', '离线': 'Offline', '已连接': 'Connected', '未连接': 'Disconnected', '未插入设备': 'No device attached', '搜索设备名、IP 或端口…': 'Search device name, IP, or port…', '查看该设备连接': 'View device connections', '刷新': 'Refresh', '网络接口': 'Network interfaces', '防火墙': 'Firewall', '系统日志': 'System log', '软件包': 'Software', '重启路由器': 'Reboot router', '路由器状态': 'Router status', '暂无已发现设备': 'No devices found', '正在读取路由器数据…': 'Loading router data…', '使用国内加速镜像（ghfast.top，失败自动切换直连）': 'Use the accelerated mirror (ghfast.top; falls back to direct connection)',
	'自动识别（默认）': 'Detect automatically (default)', '自动识别（推荐：支持单/多 WAN 与旁路由）': 'Detect automatically (recommended; supports single/multiple WAN and bypass routers)', '留空自动读取系统固件名（如 OpenWrt / ImmortalWrt）': 'Leave blank to use the firmware name (for example, OpenWrt / ImmortalWrt)', '已暂停自动刷新': 'Auto refresh paused', '每 3 秒自动刷新': 'Refreshes every 3 seconds', '近 7 天按日统计已开启，随流量自动累积': 'Daily totals for the last 7 days are accumulating automatically', '今日按小时统计已启动，随家庭流量自动累积': 'Hourly totals for today are accumulating automatically', '近 7 天统计已启动，随家庭流量自动累积': 'Totals for the last 7 days are accumulating automatically', '近期曾在线': 'Seen recently', '刚刚离线': 'Just went offline', '未提供温度': 'Temperature unavailable', '未知协议': 'Unknown protocol', 'PPPoE 拨号': 'PPPoE', 'DHCP 动态': 'DHCP', '静态 IP': 'Static IP', '基础模式 · 20 MHz': 'Legacy mode · 20 MHz', '未检测到 nlbwmon 或内核 conntrack 流量计数，单设备流量暂不可用。': 'Neither nlbwmon nor kernel conntrack accounting is available; per-device traffic is unavailable.',
	'输入自定义名称（留空恢复默认）': 'Enter a custom name (leave blank to restore the default)', '有线': 'Wired', '自动识别单/多 WAN，旁路由自动回退到 LAN，也可手动指定接口。': 'Detect single or multiple WANs automatically. Bypass routers fall back to LAN; you can also select an interface.', '检测结果已过期，请重新检测': 'Result expired; run the test again', '拥有公网 IPv4': 'Public IPv4 address', '上游可能还有一层 NAT': 'There may be another NAT layer upstream', '公网 IPv4 结果无法确认': 'Could not confirm public IPv4 status', 'LAN 未连接': 'LAN disconnected', 'LAN 已连接': 'LAN connected', '网络正常': 'Network is healthy', 'WAN 未连接': 'WAN disconnected', '旁路由 · 已联网': 'Bypass router · Connected', 'LAN 接入': 'LAN uplink', '上游 NAT': 'Upstream NAT', 'NAT 类型': 'NAT type'
};

function isEnglish() {
	var lang = ((typeof document !== 'undefined' && document.documentElement.lang) || (typeof L !== 'undefined' && L.env && L.env.lang) || (typeof navigator !== 'undefined' && navigator.language) || '').toLowerCase().replace('_', '-');
	return lang.indexOf('en') === 0;
}

function translate(value) {
	var s = String(value);
	return isEnglish() ? (ENGLISH[s] || s) : s;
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
