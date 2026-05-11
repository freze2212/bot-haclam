export const domainConfig: Record<string, { tele: string }> = {
	"kieutrinhmacao.com": {
		tele: "https://t.me/haclamhoiXX88"
	},
	"kieutrinhmacao.net": {
		tele: "https://t.me/haclamhoiXX88"
	},
	"kieutrinhmacao.org": {
		tele: "https://t.me/haclamhoiXX88"
	},
	"kieutrinhmacao.info": {
		tele: "https://t.me/haclamhoiXX88"
	},
	"kieutrinhmacao.co": {
		tele: "https://t.me/haclamhoiXX88"
	},
	"kieutrinhmacao.biz": {
		tele: "https://t.me/haclamhoiXX88"
	},
	"kieutrinhmacao.online": {
		tele: "https://t.me/haclamhoiXX88"
	},
	"kieutrinhmacao.xyz": {
		tele: "https://t.me/haclamhoiXX88"
	}
}

export const getConfigByHost = (host: string) => {
	const hostname = host.split(":")[0] ?? host
	return (
		domainConfig[hostname] ?? {
			tele: "https://t.me/haclamhoiXX88"
		}
	)
}
