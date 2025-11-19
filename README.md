# UiPath Action Center Form

A modern loan application review form with seamless UiPath Action Center integration, built with React and Cloudflare Workers.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/swati354/uipath-action-center-form)

## Overview

This application provides a professional interface for reviewing and processing loan applications through UiPath's Action Center. It features a clean, responsive design with real-time data synchronization and robust form validation.

## Key Features

- **UiPath Action Center Integration** - Native integration with UiPath's task management system
- **Real-time Data Sync** - Automatic synchronization with Action Center workflows
- **Responsive Design** - Modern, mobile-first interface built with Tailwind CSS
- **Form Validation** - Comprehensive client-side validation with user-friendly feedback
- **Professional UI** - Clean, accessible design using shadcn/ui components
- **Cloudflare Workers Backend** - Serverless architecture with Durable Objects for persistence
- **TypeScript Support** - Full type safety across frontend and backend

## Technology Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Full type safety and enhanced developer experience
- **Tailwind CSS** - Utility-first CSS framework for rapid styling
- **shadcn/ui** - High-quality, accessible UI components
- **Vite** - Fast build tool and development server
- **React Router** - Client-side routing

### Backend
- **Cloudflare Workers** - Serverless edge computing platform
- **Hono** - Fast, lightweight web framework
- **Durable Objects** - Stateful serverless storage
- **TypeScript** - Shared types between frontend and backend

### UiPath Integration
- **UiPath TypeScript SDK** - Official SDK for UiPath platform integration
- **Action Center API** - Direct integration with UiPath's task management

## Prerequisites

- [Bun](https://bun.sh/) (latest version)
- [Cloudflare account](https://cloudflare.com/) with Workers enabled
- [UiPath Cloud account](https://cloud.uipath.com/) (for Action Center integration)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd uipath-action-center-form
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Configure UiPath credentials**
   
   Update `src/uipath.ts` with your UiPath configuration:
   ```typescript
   let sdk = new UiPath({
     baseUrl: 'https://your-instance.uipath.com',
     orgName: 'your-org-name',
     tenantName: 'your-tenant-name',
     secret: 'your-api-token'
   });
   ```

4. **Start development server**
   ```bash
   bun run dev
   ```

The application will be available at `http://localhost:3000`.

## Development

### Project Structure

```
├── src/
│   ├── components/          # React components
│   │   ├── ui/             # shadcn/ui components
│   │   └── Form.tsx        # Main form component
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions
│   └── uipath.ts          # UiPath SDK configuration
├── worker/                 # Cloudflare Workers backend
│   ├── durableObject.ts   # Durable Object implementation
│   ├── userRoutes.ts      # API routes
│   └── index.ts           # Worker entry point
├── shared/                 # Shared types and utilities
└── action-schema.json     # UiPath Action Center schema
```

### Available Scripts

- `bun run dev` - Start development server
- `bun run build` - Build for production
- `bun run preview` - Preview production build locally
- `bun run deploy` - Deploy to Cloudflare Workers
- `bun run lint` - Run ESLint

### UiPath Action Center Schema

The application uses the following schema for Action Center integration:

```json
{
  "inputs": {
    "applicantName": { "type": "string", "required": true },
    "loanAmount": { "type": "number", "required": false },
    "creditScore": { "type": "number", "required": false }
  },
  "outputs": {
    "riskFactor": { "type": "integer", "required": true },
    "reviewerComments": { "type": "string", "required": false }
  },
  "outcomes": ["Accept", "Reject"]
}
```

## Usage

### Form Fields

- **Applicant Name** - Name of the loan applicant
- **Loan Amount** - Requested loan amount (decimal values supported)
- **Credit Score** - Applicant's credit score (decimal values supported)
- **Risk Factor** - Integer risk assessment (required field)
- **Reviewer Comments** - Optional comments from the reviewer

### Actions

- **Accept** - Approve the loan application
- **Reject** - Reject the loan application

Both actions require the Risk Factor field to be completed.

### UiPath Integration

The form automatically:
- Receives initial data from Action Center when opened
- Syncs form changes in real-time
- Submits completion status back to Action Center
- Handles token refresh automatically

## Deployment

### Cloudflare Workers

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/swati354/uipath-action-center-form)

**Manual Deployment:**

1. **Configure Cloudflare CLI**
   ```bash
   bunx wrangler login
   ```

2. **Deploy to Cloudflare**
   ```bash
   bun run deploy
   ```

3. **Configure environment variables** (if needed)
   ```bash
   bunx wrangler secret put UIPATH_TOKEN
   ```

### Environment Variables

The following environment variables can be configured:

- `UIPATH_BASE_URL` - UiPath instance base URL
- `UIPATH_ORG_NAME` - Organization name
- `UIPATH_TENANT_NAME` - Tenant name
- `UIPATH_BEARER_TOKEN` - API authentication token

## Configuration

### UiPath Action Center Setup

1. Create a new Action Center form in UiPath Studio
2. Use the provided `action-schema.json` for form configuration
3. Deploy the form to your UiPath tenant
4. Configure the form URL to point to your deployed application

### Customization

The application supports extensive customization:

- **Styling** - Modify `src/index.css` and component CSS files
- **Form Fields** - Update `src/components/Form.tsx` and the schema
- **Validation** - Enhance form validation logic
- **UiPath Integration** - Extend `src/uipath.ts` for additional features

## Browser Support

- Chrome/Edge 88+
- Firefox 85+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues and questions:
- Check the [UiPath Documentation](https://docs.uipath.com/)
- Review [Cloudflare Workers Documentation](https://developers.cloudflare.com/workers/)
- Open an issue in this repository