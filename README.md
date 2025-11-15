# OWASP Milestone Mapper

Visualize and analyze OWASP project milestones with an interactive, AI-powered dashboard. This tool provides a suite of features to track progress, identify risks, and manage dependencies across OWASP projects, leveraging data from the official OWASP Nest API.

## ✨ Key Features

- **Interactive Gantt Charts**: Visualize project timelines, milestones, and dependencies in a clear, interactive format.
- **Burndown & Velocity Tracking**: Monitor remaining work against your plan and track team velocity to forecast completion dates.
- **AI-Powered Analysis**: Leverage Gemini to analyze your project's critical path and automatically identify high-priority action items.
- **Automated Risk Alerts**: Automatically flag high-risk milestones based on progress, deadlines, and other heuristics.
- **Dependency Chain Visualization**: Understand the ripple effect of delays by tracing dependency chains across multiple projects.

## 🚀 Live Demo

[Explore the Dashboard](/gantt)

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react)
- **Generative AI**: [Genkit](https://firebase.google.com/docs/genkit) with Google Gemini
- **Charts**: [Recharts](https://recharts.org/)
- **Deployment**: Firebase

## ⚙️ Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Environment Variables

Before running the application, you need to set up your environment variables. Create a `.env` file in the root of the project and add your Gemini API key:

```
GEMINI_API_KEY=your_api_key_here
```

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    cd owasp-mapper
    ```

2.  Install the dependencies:
    ```bash
    npm install
    ```

### Running the Development Server

To run the application in development mode, execute the following command:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## 📁 Project Structure

- **/src/app**: Contains the main pages of the application (Landing, Gantt, Burndown, Analysis).
- **/src/components**: Reusable React components, including UI elements from Shadcn and custom dashboard components.
- **/src/lib**: Utility functions, data fetching logic (`owasp-api.ts`), and type definitions.
- **/src/ai**: Contains Genkit flows for AI-powered features.
- **/public**: Static assets.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/your-repo/issues).

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
