export const profile = {
	name: "Tobias Furtlehner",
	title: "Data Scientist | Data Engineer",
	positioning: "I design and deliver scalable data platforms and production ML systems with measurable business impact.",
	location: "Vienna, Austria",
	email: "tobiasfurtlehner@hotmail.com",
	phone: "+43 660 1006020",
	availability: "Open to data scientist and data engineering roles in Austria and remote-first teams.",
	links: {
		linkedin: "https://www.linkedin.com/in/tobias-furtlehner-193591180/",
		github: "https://github.com/Tobilence",
		resume: "https://tobiasfurtlehner.com/files/Furtlehner_CV.pdf"
	}
};

export const impactHighlights = [
	"Built an enterprise data warehouse supporting multi-department analytics.",
	"Reduced root-cause analysis time by 40% through graph-based data integration.",
	"Delivered production ML and web systems serving 10k+ monthly users.",
	"Applied ML in both industrial operations and AR/CV environments."
];

export const expertiseAreas = [
	{
		title: "Data Science",
		description: "Forecasting, statistical analysis, and decision-focused modeling for business operations."
	},
	{
		title: "Data Engineering",
		description: "Data warehousing, integration pipelines, and graph-based cross-domain analytics."
	},
	{
		title: "MLOps",
		description: "Deployment, monitoring, and lifecycle management for production machine learning systems."
	},
	{
		title: "Software Engineering",
		description: "Backend services, test automation, and reliable delivery with CI/CD practices."
	}
];

export const achievements = [
	"Built analytics foundations supporting steel purchasing optimization (~500 kT annually).",
	"Delivered a real-time analytics application for sales and customer forecasting decisions.",
	"Operationalized parking occupancy forecasting with full MLOps lifecycle ownership.",
	"Runner-up at SensAI Hack 2025 (AI with Passthrough Camera Access by Meta)."
];

export const experienceItems = [
	{
		role: "Data Scientist",
		org: "Welser Profile",
		period: "2023 - Present",
		problem:
			"Business teams needed shared, reliable analytics for purchasing, sales planning, and customer performance management.",
		system:
			"Designed and built a multi-department warehouse with graph-based integration and a real-time analytics application for forecasting and cross-functional visibility.",
		technologies: ["Data Warehousing", "Graph Integration", "Forecasting", "Real-time Analytics"],
		impact: [
			"Supported purchasing optimization for approximately 500 kT steel annually.",
			"Reduced root-cause analysis time by 40%.",
			"Enabled faster evidence-based decisions across sales and purchasing."
		]
	},
	{
		role: "Machine Learning and Software Engineer",
		org: "Freelance",
		period: "2021 - 2023",
		problem:
			"Clients needed production ML and robust digital products, not prototypes.",
		system:
			"Built parking occupancy time-series models and delivered end-to-end web platforms covering backend, frontend, deployment, and operations.",
		technologies: ["Time-series ML", "MLOps", "Java Spring", "JavaScript Frontends", "Linux"],
		impact: [
			"Implemented automated deployment, monitoring, and lifecycle management for ML models.",
			"Delivered scalable web systems serving 10k+ monthly users.",
			"Owned delivery from architecture through production operations."
		]
	},
	{
		role: "Software Developer - Test Automation",
		org: "Roc Connect",
		period: "2021 - 2022",
		problem:
			"A smart home platform required stronger regression protection and higher release confidence.",
		system:
			"Led development of automated integration and end-to-end testing infrastructure integrated with CI/CD delivery pipelines.",
		technologies: ["Jest", "Cypress", "CI/CD"],
		impact: [
			"Improved release reliability and regression detection.",
			"Established a quality engineering baseline for faster and safer delivery."
		]
	}
];

export const caseStudies = [
	{
		title: "WolfStats - Football Market Value Prediction",
		context: "Analytics project developed with SKN St Polten for football scouting and player evaluation.",
		problem: "Coaching staff needed a better way to evaluate player potential and market value trends.",
		architecture:
			"Combined historical player data, modeling workflows, and an analytical web interface for decision support.",
		solution:
			"Built a predictive analytics application that surfaced key valuation signals in a usable format for staff workflows.",
		deployment: "Delivered as a web application used by coaching stakeholders.",
		outcome: "Project was highlighted at TDWI 2025 in Munich."
	},
	{
		title: "Parking Prediction ML System",
		context: "Client-focused production ML initiative for parking occupancy forecasting.",
		problem: "Stakeholders needed reliable occupancy forecasts to support planning and operations.",
		architecture:
			"Time-series feature pipeline with model training and production lifecycle controls.",
		solution:
			"Developed forecasting models and integrated MLOps practices for deployment, monitoring, and model updates.",
		deployment: "Operationalized in production environments with lifecycle management.",
		outcome: "Enabled practical, continuously managed forecasts instead of static model handoffs."
	},
	{
		title: "Relaxing Garden - AR/CV Biofeedback Experience",
		context: "Hackathon project combining computer vision, physiological signals, and mixed reality.",
		problem: "Traditional biofeedback interfaces can feel clinical and reduce engagement.",
		architecture:
			"Flask API streamed HR/HRV-based relaxation scores into a Unity AR experience with responsive procedural growth.",
		solution:
			"Created an immersive garden that grows as users relax, translating biometrics into intuitive visual feedback.",
		deployment: "Demonstrated as a working hackathon prototype with end-to-end data flow.",
		outcome: "Runner-up at SensAI Hack 2025 in Barcelona.",
		sourceUrl: "https://devpost.com/software/relaxing-garden"
	},
	{
		title: "Real-time Analytics Application",
		context: "Industrial analytics system used by sales teams.",
		problem: "Teams required faster insight into customer performance and purchasing scenarios.",
		architecture:
			"Integrated real-time data views with forecasting and cross-department data models.",
		solution:
			"Built a real-time web application that consolidated analytics and forecasting into a practical decision interface.",
		deployment: "Used by business users for recurring operational decision making.",
		outcome: "Improved speed and quality of sales and purchasing evaluations."
	}
];

export const aboutNarrative = [
	"I am a data scientist and data engineer with a software engineering foundation focused on practical, production-ready systems.",
	"My transition from software delivery into data science was driven by a simple observation: business impact increases when data infrastructure, modeling, and product integration are designed together.",
	"I work best on problems that require end-to-end ownership, from structuring source data to shipping ML-powered applications used in daily operations.",
	"My interests are industrial analytics, forecasting, and applied computer vision where robust engineering directly amplifies model value."
];
