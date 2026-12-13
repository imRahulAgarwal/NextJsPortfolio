export const projectStatusLabels = {
	liveActiveDevelopment: "Live · active development",
	liveOngoingSupport: "Live · ongoing support",
	deployedPreLaunch: "Deployed · pre-launch",
} as const;

export type TProjectStatus = keyof typeof projectStatusLabels;
