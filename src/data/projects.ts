import type {
  MobileScreenGalleryConfig,
  MobileShowcaseScreen,
} from '@/features/case-study/mobile-screen-gallery';
import type { WatchShowcaseScreen } from '@/features/case-study/watch-screen-gallery';
import { siteConfig } from '@/shared/lib/site-config';

export type ProjectCategory = 'DevOps' | 'UI/UX Design';
export type ProjectTemplate = 'devops' | 'design';

export interface ProjectStage {
  name: string;
  tool: string;
  detail: string;
  iconName: string;
  responsibility?: string;
  command?: string;
  guardrail?: string;
}

export interface MetricItem {
  label: string;
  value: string;
  note?: string;
}

export interface SpecGroup {
  category: string;
  items: string[];
}

export interface ArchitectureDecision {
  id: string;
  title: string;
  tag: string;
  configuration: string;
  implication: string;
}

export interface ScreenItem {
  title: string;
  desc: string;
  iconName?: string;
  image?: string;
}

export interface ProofScreenTab {
  title: string;
  badge?: string;
  desc: string;
  image: string;
  highlights?: string[];
}

export interface EngineeringChallenge {
  id: string;
  title: string;
  category: string;
  problem: string;
  solution: string;
  codeSnippet?: {
    language: string;
    code: string;
  };
  impact: string;
}

export interface UXDecision {
  id: string;
  title: string;
  tag: string;
  overview: string;
  keyPoints: {
    title: string;
    detail: string;
  }[];
}

export interface IaCWorkflowStep {
  step: string;
  phase: string;
  command: string;
  action: string;
  guardrail: string;
}

export interface DialogShowcaseItem {
  id: string;
  title: string;
  tag: string;
  image: string;
  desc: string;
}

export interface DialogShowcaseConfig {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  canvasBg?: string;
  moreLink?: {
    label: string;
    href: string;
  };
  items: DialogShowcaseItem[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  tagline: string;
  category: ProjectCategory;
  template: ProjectTemplate;
  role: string;
  date?: string;
  tools: string[];
  summary: string;
  archivedParagraph?: string;
  seoTitle: string;
  seoDescription: string;
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
  figmaUrl?: string;
  hasLivePreview?: boolean;
  availabilityNote?: string;
  repoRequest?: {
    label: string;
    subject: string;
    note?: string;
  };
  designOwnershipNote?: {
    ownershipTitle: string;
    ownershipText: string;
    feedbackTitle?: string;
    feedbackText?: string;
  };
  metrics: MetricItem[];
  // DevOps specific
  pipelineFlow?: string;
  stages?: ProjectStage[];
  breakdown?: { stage: string; action: string; detail: string }[];
  architectureDecisions?: ArchitectureDecision[];
  infrastructureSpecs?: SpecGroup[];
  codeSnippets?: { title: string; language: string; code: string }[];
  engineeringChallenges?: EngineeringChallenge[];
  iacWorkflow?: IaCWorkflowStep[];
  // Design specific
  challenge?: string;
  solution?: string;
  screens?: ScreenItem[];
  hideScreenCount?: boolean;
  designSystemTokens?: {
    typography: string[];
    colors: { name: string; hex: string }[];
    tokensCount?: number;
    colorsNote?: string;
  };
  keyFindings?: string[];
  proofSectionTitle?: string;
  proofSectionSubtitle?: string;
  proofSectionBadge?: string;
  proofScreens?: ProofScreenTab[];
  uxDecisions?: UXDecision[];
  mobileShowcase?: MobileShowcaseScreen[];
  mobileShowcaseConfig?: MobileScreenGalleryConfig;
  dialogShowcase?: DialogShowcaseConfig;
  watchShowcase?: WatchShowcaseScreen[];
  // Placeholder markers
  isDraftSlot?: boolean;
  todoPlaceholders?: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: '01',
    slug: 'cicd-pipeline-ml-app',
    title: 'CI/CD Pipeline for an ML App',
    shortTitle: 'CI/CD Pipeline · ML App',
    subtitle: 'Automated CI Pipeline for Heart Disease Prediction',
    tagline: 'DevOps · CI/CD & Cloud Infrastructure',
    category: 'DevOps',
    template: 'devops',
    role: 'DevOps Engineer',
    date: '2024',
    tools: ['GitHub', 'Jenkins', 'Docker', 'Pytest', 'Nexus', 'AWS ECR', 'AWS EC2', 'Terraform', 'SSM'],
    summary:
      'Built a CI pipeline for a Flask-based Heart Disease Prediction app. Jenkins runs the pytest suite for REST endpoints and ML feature schemas and aborts on failure, builds a Docker image, pushes build-number and latest tags to a private Sonatype Nexus registry and AWS ECR, and replaces the running container on port 5000. Terraform provisions the AWS side, including ECR, an EC2 host with Docker and SSM access, and an IAM deployment identity. The backend and React/nginx UI run together on AWS, where deployment is currently manual.',
    archivedParagraph:
      'Automated code validation, Docker image packaging, Nexus and AWS ECR publishing, and local container replacement for a Heart Disease Machine Learning API — with build-number and latest tags for traceable releases.',
    seoTitle: 'CI/CD Pipeline for ML App | Khush Makwana DevOps Case Study',
    seoDescription:
      'Technical breakdown of the Jenkins CI/CD pipeline using Pytest, Docker, Sonatype Nexus, AWS ECR, Terraform, and local container deployment for a Heart Disease Machine Learning application.',
    image: '/assets/cicd-ml-pipeline.svg',
    githubUrl: 'https://github.com/iamkhush30/HeartRisk-Predictor',
    hasLivePreview: false,
    metrics: [
      { label: 'Pipeline Automation', value: 'Automated CI', note: 'Test → build → push on each pipeline run' },
      { label: 'Target Registries', value: 'Dual Registry', note: 'Nexus + AWS ECR · build-number and latest tags' },
      { label: 'AWS Deployment', value: 'Manual', note: 'CI is automated; AWS deployment is performed manually' },
    ],
    pipelineFlow: 'Source → Trigger → Checkout → Pytest in venv (REST & ML Schemas) → Docker Build → Tag (BUILD_NUMBER + latest) → Push to Nexus & ECR → Replace Local Container on :5000',
    stages: [
      {
        name: 'Source & Trigger',
        tool: 'GitHub',
        detail: 'Source change & pipeline trigger',
        iconName: 'Github',
        responsibility: 'Provides the application source that starts the Jenkins pipeline.',
        command: 'Push to main',
        guardrail: 'Source: GitHub repository. Jenkins job trigger settings control when a source change starts this pipeline.',
      },
      {
        name: 'Checkout',
        tool: 'Jenkins SCM',
        detail: 'Repository source checkout',
        iconName: 'Settings',
        responsibility: 'Checks out the Jenkinsfile and project source before running the declarative pipeline stages.',
        command: 'Pipeline script from SCM',
        guardrail: 'Jenkins checks out the repository at the configured branch/revision and runs the Jenkinsfile found in that checkout.',
      },
      {
        name: 'Jenkins',
        tool: 'Jenkins Declarative Pipeline',
        detail: 'SCM checkout & stage orchestration',
        iconName: 'Settings',
        responsibility: 'Checks out the repository and executes the Jenkinsfile stages sequentially on the Jenkins Windows agent.',
        command: 'Jenkinsfile',
        guardrail: 'The Jenkinsfile defines one Windows agent pipeline with sequential Test, Build, Nexus, ECR, and local container stages.',
      },
      {
        name: 'Run Unit & Schema Tests',
        tool: 'Python & Pytest',
        detail: 'API and schema validation',
        iconName: 'Activity',
        responsibility: 'Creates or reuses a workspace virtual environment, installs pinned and current dependencies, and runs test_app.py before packaging.',
        command: 'venv\\Scripts\\python -m pytest test_app.py -v',
        guardrail: 'The stage uses a workspace venv, installs requirements.txt and pytest with retry/timeout flags, checks errorlevel, and has a 30-minute timeout.',
      },
      {
        name: 'Build Docker Image',
        tool: 'Docker',
        detail: 'python:3.11-slim image',
        iconName: 'Box',
        responsibility: 'Packages the Flask API, the cardio model bundle, custom unpickler code, and runtime dependencies into an ml-app image.',
        command: 'docker build -t ml-app .',
        guardrail: 'The Dockerfile uses python:3.11-slim, installs build-essential and gcc, copies requirements before source, and has a 40-minute build timeout.',
      },
      {
        name: 'Push to Nexus',
        tool: 'Sonatype Nexus',
        detail: 'nexus-docker-repo · host.docker.internal:8082',
        iconName: 'Database',
        responsibility: 'Authenticates with Jenkins credentials, tags the image with BUILD_NUMBER and latest, and pushes both tags to Nexus.',
        command: 'docker push host.docker.internal:8082/nexus-docker-repo/ml-app:${BUILD_NUMBER}',
        guardrail: 'Nexus credentials use Jenkins credentials ID nexus-credentials; docker login receives the password through stdin, and push exit codes are checked.',
      },
      {
        name: 'Push to AWS ECR',
        tool: 'Amazon ECR',
        detail: 'ap-south-1 / ml-app',
        iconName: 'Database',
        responsibility: 'Uses Jenkins AWS credentials to authenticate to ECR, then publishes the build-number and latest tags to the account repository.',
        command: 'aws ecr get-login-password --region ap-south-1',
        guardrail: 'AWS credentials use Jenkins ID aws-jenkins-creds, the account ID and ap-south-1 ECR endpoint are resolved in the batch script, and the stage has a 90-minute timeout.',
      },
      {
        name: 'Remove Older',
        tool: 'Local Container Replacement',
        detail: 'Replace ml-container · port 5000',
        iconName: 'Zap',
        responsibility: 'Removes an existing ml-container if present, then starts the newly built ml-app image as a local Docker container.',
        command: 'docker run -d -p 5000:5000 --name ml-container ml-app',
        guardrail: 'The stage removes the existing ml-container and starts ml-app on port 5000; docker image prune -f runs in the pipeline post-always block.',
      },
    ],
    breakdown: [
      { stage: 'Source', action: 'Source change is made in the GitHub repository', detail: 'Push/commit to main' },
      { stage: 'Trigger', action: 'A GitHub source change starts the Jenkins pipeline', detail: 'Configured in the Jenkins job' },
      { stage: 'Checkout', action: 'Jenkins checks out the repository source', detail: 'Jenkinsfile and application files' },
      { stage: 'Jenkins', action: 'Declarative Jenkinsfile orchestrates the pipeline', detail: 'SCM checkout · Windows Jenkins agent' },
      { stage: 'Test', action: 'Workspace virtualenv runs Pytest before Docker packaging', detail: 'test_app.py · Flask REST endpoints and ML feature schemas' },
      { stage: 'Build', action: 'Docker builds the Flask ML container', detail: 'docker build -t ml-app .' },
      { stage: 'Nexus', action: 'Build-number and latest tags are pushed to Nexus', detail: 'host.docker.internal:8082/nexus-docker-repo/ml-app' },
      { stage: 'ECR', action: 'Build-number and latest tags are pushed to AWS ECR', detail: 'ap-south-1 · ml-app repository' },
      { stage: 'Local replace', action: 'Existing ml-container is removed and recreated', detail: 'ml-container · port 5000' },
      { stage: 'Terraform AWS', action: 'Terraform provisions the AWS deployment foundation', detail: 'ECR · EC2 · Docker · SSM · Jenkins IAM identity' },
    ],
    infrastructureSpecs: [
      {
        category: 'Application Stack',
        items: ['Frontend: React application served with nginx', 'Backend: Python Flask REST API', 'Deployment: Backend and React/nginx UI run together on AWS with manual deployment'],
      },
      {
        category: 'CI/CD Architecture',
        items: ['Jenkins declarative pipeline with a workspace virtual environment', 'Pytest runs Flask /api/health and /api/predict tests plus ML feature schema checks before image build', 'Pytest failure aborts the pipeline before Docker packaging', 'Docker Engine for reproducible backend image builds', 'Sonatype Nexus private Docker repository and AWS ECR for build-number/latest artifacts'],
      },
      {
        category: 'Security & Integrity',
        items: ['Jenkins username/password credentials injected withCredentials', 'Docker registry passwords passed through --password-stdin', 'AWS IAM identity limited to ECR and SSM actions', 'Terraform EC2 metadata tokens required and root storage encrypted'],
      },
      {
        category: 'Terraform AWS Provisioning',
        items: ['Terraform >= 1.5 and AWS provider ~> 5.0 provision resources in ap-south-1', 'Amazon Linux 2023 EC2 host in the default VPC with Docker and 2 GB swap', 'ECR repository ml-app with scan-on-push and last-2-images lifecycle policy', 'EC2 IAM profile with SSM managed access and ECR read-only access', 'Dedicated Jenkins IAM user with ECR push/login and SSM send-command permissions', 'AWS deployment is currently manual; the Jenkinsfile does not run an EC2 deployment stage'],
      },
    ],
    engineeringChallenges: [
      {
        id: '01',
        title: 'CatBoost Dependency Compilation in a Slim Docker Image',
        category: 'Docker Build & C Toolchain',
        problem:
          'The python:3.11-slim base image does not include the native build tools needed for dependencies such as CatBoost.',
        solution:
          'Installed build-essential and gcc before installing Python requirements, then cleaned the apt package lists. The Dockerfile remains single-stage and installs from requirements.txt with pip --no-cache-dir.',
        impact: 'The Docker build can install the required ML dependencies without measured claims about image footprint or wheel compilation.',
      },
      {
        id: '02',
        title: 'Jenkins Service Account Couldn’t See Python or Docker',
        category: 'Jenkins on Windows & PATH',
        problem:
          'Jenkins ran as a Windows service (nt authority\\system), so stages failed with "python" is not recognized as an internal or external command and later "docker" is not recognized, even though both worked in my terminal. After the PATH fix, docker build still failed with open //./pipe/docker_engine: The system cannot find the file specified, because Docker Desktop’s engine lives in my user session.',
        solution:
          'Added a debug stage with whoami and echo %PATH% to confirm the account, set PATH once in the Jenkinsfile environment block, and pointed Jenkins at Docker’s local TCP endpoint with DOCKER_HOST. I kept that endpoint local-only, since it has no authentication.',
        impact: 'Jenkins now resolves both Python and Docker consistently and can reach the Docker Desktop engine.',
      },
      {
        id: '03',
        title: 'Dependency Downloads Timing Out on a Slow Connection',
        category: 'Python & Pip',
        problem:
          'The catboost download (about 100 MB) ran at about 150 kB/s and failed with ReadTimeoutError: HTTPSConnectionPool(host=\'files.pythonhosted.org\'). pytest never got installed, so the test stage failed after about 5 minutes.',
        solution:
          'Moved installs into a workspace virtualenv that later builds reuse, raised the limits with --default-timeout=300 --retries 10, and added stage timeouts so a stuck download can’t hang the pipeline. The Jenkins Docker build runs without a --no-cache override, while the Dockerfile copies requirements.txt before the application source so Docker can reuse the dependency layer.',
        impact: 'Dependency installation is more resilient, reusable, and bounded on slow connections.',
      },
      {
        id: '04',
        title: 'A Green Pipeline That Hid Failures',
        category: 'Pipeline Reliability',
        problem:
          'My first Nexus stage was wrapped in catchError(buildResult: \'SUCCESS\'), so a failed push left the stage orange while the build stayed green. The old container was also removed before the tests ran, so a failing build could take down a working deployment.',
        solution:
          'Removed catchError, moved Pytest to the start of the pipeline, and ordered Nexus and ECR pushes before local container replacement. Login and registry push failures are checked explicitly, and Docker credentials are passed with --password-stdin so passwords stay out of logs.',
        impact: 'Pipeline status now matches command outcomes, tests run first, and deployment is protected from failed pushes.',
      },
      {
        id: '05',
        title: 'Nexus Refused to Overwrite the latest Tag',
        category: 'Registry Policy',
        problem:
          'The first build pushed fine, but the next one failed with error from registry: ... cannot be updated as asset already exists and redeploy is not allowed.',
        solution:
          'Tagged each image with its build number plus a moving latest, and changed the repository’s deployment policy to allow redeploy. Build-number tags stay as rollback points.',
        impact: 'Repeated deployments work with a moving latest tag while preserving immutable build-number rollback points.',
      },
      {
        id: '06',
        title: 'Disk Space Disappearing',
        category: 'Docker Storage Management',
        problem:
          'After setting up Jenkins, Nexus and Docker, free disk dropped from about 75 GB to 58 GB. docker system df showed 5.6 GB of images, 3.4 GB of it reclaimable (duplicate test tags).',
        solution:
          'Removed the extra registry tags after each push with docker rmi and added docker image prune -f to the pipeline’s post step. Stale registry tags are cleaned without using prune -a, preserving cached Docker layers. Terraform applies an ECR lifecycle policy that keeps the last 2 images.',
        impact: 'Duplicate and stale test images are cleaned up without discarding reusable cached layers.',
      },
    ],
    todoPlaceholders: [],
  },

  {
    id: '02',
    slug: 'aws-terraform-infrastructure',
    title: 'Terraform-Provisioned AWS Infrastructure',
    shortTitle: 'AWS Terraform Infra',
    subtitle: 'Modular AWS Infrastructure as Code for Free-Tier Compute, S3, & DynamoDB',
    tagline: 'AWS Cloud & Infrastructure as Code',
    category: 'DevOps',
    template: 'devops',
    role: 'Cloud & DevOps Engineer',
    date: '2025',
    tools: ['Terraform (HCL)', 'AWS Provider', 'AWS EC2', 'AWS S3', 'DynamoDB', 'Nginx'],
    summary:
      'Architected and provisioned modular AWS cloud infrastructure in ap-south-1 (Mumbai) using Terraform (>= 1.5.0) and AWS Provider (~> 6.0). Features automated Canonical Ubuntu AMI resolution, Free-Tier-optimized EC2 instances bootstrapped with Nginx via user_data, encrypted and versioned S3 object storage with public access blocks, an on-demand DynamoDB table, and a multi-environment module architecture generating isolated dev, stg, and prd stacks.',
    seoTitle: 'Terraform AWS Infrastructure | Khush Makwana Cloud & DevOps',
    seoDescription:
      'Accurate breakdown of modular AWS infrastructure built with Terraform (>= 1.5.0, AWS Provider ~> 6.0) in ap-south-1: Dynamic Ubuntu AMI, EC2 with Nginx user_data, encrypted S3, on-demand DynamoDB, and multi-environment modules.',
    image: '/assets/terraform-aws-infrastructure-overview.svg',
    githubUrl: 'https://github.com/iamkhush30/aws-terraform-infrastructure',
    hasLivePreview: false,
    isDraftSlot: false,
    metrics: [
      { label: 'Provisioning Mode', value: '100% IaC', note: 'Zero manual AWS console clicks · Pure HCL' },
      { label: 'Code Architecture', value: 'Modular HCL', note: 'DRY child module with multi-environment parity' },
      { label: 'Module Scope', value: 'dev · stg · prd', note: '3 environment stacks via ./my_app_infra_module' },
    ],
    pipelineFlow: 'Terraform CLI (>= 1.5.0) → Dynamic Canonical AMI → EC2 (Nginx) → Encrypted S3 → DynamoDB (On-Demand)',
    stages: [
      {
        name: 'Provider & Region',
        tool: 'AWS ~> 6.0',
        detail: 'ap-south-1 region constraint',
        iconName: 'Settings',
        responsibility: 'Locks AWS provider to modern ~> 6.0 constraints and configures isolated ap-south-1 (Mumbai) regional endpoints.',
        command: 'aws provider { region = "ap-south-1" }',
        guardrail: 'Strict provider version pinning prevents breaking syntax changes across Terraform CLI versions.',
      },
      {
        name: 'AMI Discovery',
        tool: 'data.aws_ami',
        detail: 'Dynamic Ubuntu 22.04 LTS (Canonical)',
        iconName: 'Layers',
        responsibility: 'Queries Canonical official AWS owner (099720109477) for the most recent Ubuntu Jammy 22.04 LTS HVM AMI.',
        command: 'data "aws_ami" "ubuntu" { most_recent = true }',
        guardrail: 'Dynamic discovery eliminates hardcoded regional AMI IDs and stale OS image errors.',
      },
      {
        name: 'Compute & Web',
        tool: 'EC2 & Nginx',
        detail: 't2.micro / t3.micro + user_data script',
        iconName: 'Box',
        responsibility: 'Provisions economical Free-Tier compute instance and bootstraps headless Nginx web server via automated user_data script.',
        command: 'aws_instance.my_app_ec2 { user_data = file(...) }',
        guardrail: 'Instance type regex validation (^t[23]\\.) guarantees adherence to AWS Free-Tier budget limits.',
      },
      {
        name: 'Object Storage',
        tool: 'AWS S3',
        detail: 'AES256 SSE · Versioning · 4x Public Block',
        iconName: 'Database',
        responsibility: 'Provisions private S3 bucket with default server-side encryption (AES-256) and state/asset versioning enabled.',
        command: 'aws_s3_bucket + aws_s3_bucket_public_access_block',
        guardrail: 'Explicit 4-layer public access block prevents accidental public data exposure.',
      },
      {
        name: 'NoSQL Table',
        tool: 'DynamoDB',
        detail: 'PAY_PER_REQUEST on-demand billing',
        iconName: 'Zap',
        responsibility: 'Provisions serverless DynamoDB table with partition key routing for fast key-value lookups.',
        command: 'aws_dynamodb_table { billing_mode = "PAY_PER_REQUEST" }',
        guardrail: 'On-demand capacity mode guarantees $0 idle hourly costs when no read/write traffic occurs.',
      },
    ],
    engineeringChallenges: [
      {
        id: '01',
        title: 'Dynamic AMI Resolution vs. Regional Hardcoding',
        category: 'AMI Lifecycle & Multi-Region Portability',
        problem:
          'Hardcoding Ubuntu AMI IDs directly in EC2 resource blocks breaks portability across AWS regions because AMI IDs differ by region and change as Canonical releases updated builds.',
        solution:
          'Implemented a dynamic data source (data.aws_ami.ubuntu) querying Canonical owner 099720109477 with most_recent = true and name filter for ubuntu-jammy-22.04-amd64-server-*. Terraform automatically resolves the latest available AMI at plan time.',
        impact: 'Eliminated manual AMI updates and eliminated deployment errors caused by stale or region-mismatched image IDs.',
      },
      {
        id: '02',
        title: 'Environment Drift in Multi-Tier Deployments',
        category: 'Modular IaC & Environment Parity',
        problem:
          'Duplicating EC2, S3, and DynamoDB resource definitions across separate dev, staging, and production files leads to configuration drift, hardcoded naming collisions, and unmaintainable code.',
        solution:
          'Architected a reusable child module (./my_app_infra_module) parameterized by my_env with strict variable validation. Composed root main.tf to instantiate dev-app, stg-app, and prd-app from a single source of truth, returning isolated public IP outputs.',
        impact: 'Enforced 100% environment parity with scoped resource naming while eliminating code duplication across all stages.',
      },
    ],
    infrastructureSpecs: [
      {
        category: 'Security Hardening Baseline',
        items: [
          'S3 4-Layer Public Access Block: all 4 public access vectors blocked (block_public_acls, block_public_policy, ignore_public_acls, restrict_public_buckets)',
          'S3 Server-Side Encryption (AES-256) & Object Versioning enabled by default',
          'Decoupled Security Group architecture: standalone ingress rules for HTTP (80) & SSH (22)',
          'SSH key pair authentication via km-cloud-key (khush-key.pub)',
        ],
      },
      {
        category: 'Cost Governance & Quota Protection',
        items: [
          'Free Tier EBS Protection: strict validation block capping instance_count between 1 and 3 (10GB gp3 root volume)',
          'Instance Type Guardrails: regex validation restricting compute to economical t2/t3 families (^t[23]\\.)',
          'Serverless On-Demand Pricing: DynamoDB PAY_PER_REQUEST billing ($0 idle infrastructure cost)',
          'Zero High-Cost Managed Services: no provisioned NAT Gateways or idle ALB hourly charges',
        ],
      },
    ],
    iacWorkflow: [
      {
        step: '01',
        phase: 'Pre-Flight Syntax & Schema Check',
        command: 'terraform fmt -check && terraform validate',
        action: 'Validates HCL formatting conventions, variable constraints, and AWS provider schema rules before initiating any cloud API calls.',
        guardrail: 'Catches syntax errors and missing required arguments locally with zero cloud delay.',
      },
      {
        step: '02',
        phase: 'Deterministic Plan Generation',
        command: 'terraform plan -out=tfplan',
        action: 'Diffs existing AWS state against configuration and writes a cryptographically locked execution binary.',
        guardrail: 'Pre-computes exact resource graph (+15 to add, 0 to change, 0 to destroy) with zero surprise destructions.',
      },
      {
        step: '03',
        phase: 'State-Locked Provisioning',
        command: 'terraform apply "tfplan"',
        action: 'Provisions child module resources (dev, stg, or prd) sequentially following the dependency graph (AMI -> SG/Key -> EC2 -> S3/DynamoDB).',
        guardrail: 'Applies only the inspected plan binary; state locking prevents concurrent apply collisions.',
      },
      {
        step: '04',
        phase: 'Telemetry & Smoke Verification',
        command: 'terraform output && curl -I http://<public_ip>',
        action: 'Extracts public IPv4 addresses and automated user_data bootstrap outputs to verify HTTP 200 OK on Nginx web server.',
        guardrail: 'Confirms compute instance and web server readiness immediately without AWS console log hunting.',
      },
      {
        step: '05',
        phase: 'Zero-Cost Controlled Teardown',
        command: 'terraform destroy',
        action: 'Reverses the dependency tree cleanly, terminating compute, storage buckets, and tables once validation testing concludes.',
        guardrail: 'Ensures no orphaned EBS volumes, elastic IPs, or idle services remain running on the AWS account.',
      },
    ],
    todoPlaceholders: [],
  },

  {
    id: '05',
    slug: 'aws-web-hosting',
    title: 'AWS Portfolio Web Hosting',
    shortTitle: 'AWS Web Hosting · Terraform',
    subtitle: 'Static Portfolio Hosting on AWS',
    tagline: 'AWS · Terraform · Static Web Hosting',
    category: 'DevOps',
    template: 'devops',
    role: 'Cloud Engineer',
    tools: [
      'Terraform',
      'AWS VPC',
      'Amazon EC2',
      'Auto Scaling',
      'Application Load Balancer',
      'Apache',
      'AWS Systems Manager',
    ],
    summary:
      'Built and tested an AWS hosting setup through the AWS Management Console, then recreated the infrastructure with Terraform. The configuration serves a static Next.js export with Apache on EC2 instances in private subnets, reached through an internet-facing Application Load Balancer. A two-Availability-Zone VPC and Auto Scaling Group define the network and compute layout.',
    archivedParagraph:
      'The project follows a manual-first workflow: provision and test the hosting setup in the AWS Console, then describe its network, load balancing, instance access, and scaling configuration as Terraform resources.',
    seoTitle: 'AWS Portfolio Web Hosting with Terraform | Khush Makwana',
    seoDescription:
      'A Cloud Engineer case study covering a static portfolio hosting setup on AWS, first built and tested through the AWS Console and then implemented with Terraform.',
    image: '/assets/aws-webapp-architecture.svg',
    githubUrl: 'https://github.com/iamkhush30/AWS-webapp-terraform',
    hasLivePreview: false,
    metrics: [
      {
        label: 'Availability Zones',
        value: '2 AZs',
        note: 'Public and private subnets in ap-south-1a and ap-south-1b',
      },
      {
        label: 'Auto Scaling Range',
        value: '2–4 EC2',
        note: 'Configured minimum 2, desired 2, and maximum 4 instances',
      },
      {
        label: 'Scaling Target',
        value: '50% CPU',
        note: 'Auto Scaling target tracking is configured for 50% average CPU utilization',
      },
    ],
    pipelineFlow:
      'Internet → Application Load Balancer (HTTP :80) → Target Group → Apache on EC2 in private subnets',
    stages: [
      {
        name: 'Network Foundation',
        tool: 'VPC · Public & Private Subnets',
        detail: 'Two Availability Zones · 10.0.0.0/16',
        iconName: 'Layers',
        responsibility:
          'Creates the VPC, internet gateway, two public subnets, two private subnets, and route tables across ap-south-1a and ap-south-1b.',
        command: '10.0.0.0/16',
        guardrail:
          'The ALB and NAT Gateway use public subnets; the Auto Scaling Group uses private subnets. One NAT Gateway provides outbound access for instance bootstrap.',
      },
      {
        name: 'Public Entry',
        tool: 'Application Load Balancer',
        detail: 'Internet-facing · HTTP listener on port 80',
        iconName: 'Activity',
        responsibility:
          'Accepts public HTTP traffic and forwards it through a target group to the web instances.',
        command: 'HTTP :80',
        guardrail:
          'The ALB security group allows inbound TCP port 80 from the internet; the listener forwards to the configured target group.',
      },
      {
        name: 'Private Web Tier',
        tool: 'EC2 Auto Scaling Group',
        detail: 'Ubuntu · Apache · Private subnets',
        iconName: 'Box',
        responsibility:
          'Runs the portfolio web servers on EC2 instances distributed across the two private subnets.',
        command: 't3.small · 8 GiB gp3',
        guardrail:
          'The instance security group accepts HTTP only from the ALB security group. The launch template requires IMDSv2 and uses an encrypted gp3 root volume.',
      },
      {
        name: 'Instance Bootstrap',
        tool: 'Apache · Git · User Data',
        detail: 'Install web server and copy static site files',
        iconName: 'Settings',
        responsibility:
          'Installs Apache and Git, clones the configured portfolio repository branch, copies its contents to /var/www/html/, and enables Apache.',
        command: 'git clone --branch main',
        guardrail:
          'The bootstrap script expects the repository contents to be the pre-built static site; it does not run a Next.js build.',
      },
      {
        name: 'Health & Scaling',
        tool: 'ELB Health Checks · CPU Target Tracking',
        detail: 'HTTP / health check · CPU target 50%',
        iconName: 'Activity',
        responsibility:
          'Keeps the Auto Scaling Group within its configured capacity range and uses average CPU utilization for target tracking.',
        command: '2–4 instances · 50% CPU target',
        guardrail:
          'The group is configured for a minimum of 2, desired capacity of 2, and maximum of 4 instances, with ELB health checks and a 300-second grace period.',
      },
    ],
    architectureDecisions: [
      {
        id: '01',
        title: 'Private web tier, managed access',
        tag: 'Security & access',
        configuration:
          'EC2 instances run in private subnets. Their security group allows HTTP only from the ALB; no SSH ingress rule or key pair is configured. The instance role attaches AmazonSSMManagedInstanceCore.',
        implication:
          'Web requests enter through the ALB, while instance access is configured for Systems Manager.',
      },
      {
        id: '02',
        title: 'Two-AZ web tier',
        tag: 'Availability',
        configuration:
          'The Auto Scaling Group uses private subnets in two Availability Zones. in the first public subnet provides outbound access for both.',
        implication:
          'The web tier spans two Availability Zones, but private outbound access depends on that single NAT Gateway.',
      },
      {
        id: '03',
        title: 'Static site supplied at launch',
        tag: 'Deployment',
        configuration:
          'User data installs Apache and Git, clones the configured repository branch, and copies repository-root contents to /var/www/html/.',
        implication:
          'The repository must contain the pre-built static export; the bootstrap script does not run a Next.js build.',
      },
    ],
    infrastructureSpecs: [
      {
        category: 'Network Layout',
        items: [
          'VPC CIDR: 10.0.0.0/16 with DNS hostnames and DNS resolution enabled',
          'Two public and two private subnets across ap-south-1a and ap-south-1b',
          'Internet Gateway routes public subnet traffic',
          'One NAT Gateway in the first public subnet provides outbound access for private instances',
        ],
      },
      {
        category: 'Traffic & Instance Access',
        items: [
          'Internet-facing Application Load Balancer with an HTTP listener on port 80',
          'ALB forwards requests to an HTTP target group with a / health check configured for status 200',
          'EC2 security group allows HTTP only from the ALB security group',
          'The EC2 IAM role attaches AmazonSSMManagedInstanceCore for Systems Manager access; no SSH ingress rule or key pair is configured',
          'Launch Template requires IMDSv2 tokens',
        ],
      },
      {
        category: 'Compute & Static-Site Bootstrap',
        items: [
          'Ubuntu AMI is resolved dynamically through Canonical’s public SSM parameter',
          'Default instance type is t3.small with an encrypted 8 GiB gp3 root volume',
          'User data installs Apache and Git, then clones the configured GitHub repository branch',
          'The script copies repository-root contents to /var/www/html/ and removes the cloned .git directory',
          'The configured repository is expected to contain the pre-built static Next.js export',
        ],
      },
    ],
    iacWorkflow: [
      {
        step: '01',
        phase: 'Initialize Terraform',
        command: 'terraform init',
        action:
          'Initializes the working directory and installs the required AWS provider.',
        guardrail:
          'The configuration requires Terraform >= 1.5.0 and AWS provider ~> 6.0.',
      },
      {
        step: '02',
        phase: 'Validate Configuration',
        command: 'terraform validate',
        action:
          'Checks the Terraform configuration for syntax and internal consistency.',
        guardrail:
          'Run validation before generating a plan so configuration errors are surfaced early.',
      },
      {
        step: '03',
        phase: 'Review the Plan',
        command: 'terraform plan',
        action:
          'Previews the infrastructure changes Terraform proposes for the current configuration.',
        guardrail:
          'Review the proposed changes before applying them to the AWS account.',
      },
      {
        step: '04',
        phase: 'Apply the Configuration',
        command: 'terraform apply',
        action:
          'Creates or updates the AWS resources described by the reviewed plan.',
        guardrail:
          'The AWS resources incur hourly charges; keep the deployment active only when needed.',
      },
      {
        step: '05',
        phase: 'Tear Down Test Resources',
        command: 'terraform destroy',
        action:
          'Removes the resources managed by this Terraform configuration when the test deployment is no longer needed.',
        guardrail:
          'Confirm the planned resources before destroying them.',
      },
    ],
  },

  {
    id: '06',
    slug: 'service-track',
    title: 'ServiceTrack · Service Business App',
    hideScreenCount: true,
    shortTitle: 'ServiceTrack',
    subtitle: 'Mobile SaaS App for Client Tracking, Service Reminders, Billing & Inventory',
    tagline: 'Mobile UI/UX Case Study',
    category: 'UI/UX Design',
    template: 'design',
    role: 'UI/UX Designer',
    tools: ['Mobile UI/UX', 'Design Systems', 'User Feedback', 'Usability Testing', 'User Flows', 'Flutter'],
    summary:
      'A mobile-first SaaS application built for small service businesses to manage clients, recurring service reminders, inventory, billing PDFs, analytics, encrypted local backups, and subscription plans in one connected workflow. I designed every screen end to end while thinking as both a UI and UX designer, then walked through the flows with real users and refined the layouts based on their feedback.',
    archivedParagraph:
      'Focused on clarity in real-world field conditions: high-contrast urgency badges, one-thumb orange action buttons, bottom-sheet forms that preserve context, and explicit confirmation guardrails around destructive or billing actions.',
    seoTitle: 'ServiceTrack Mobile App | Khush Makwana UI/UX Case Study',
    seoDescription:
      'UI/UX case study for ServiceTrack — a 19-screen mobile SaaS app for service businesses featuring recurring reminders, WhatsApp follow-ups, billing, inventory, analytics, and tiered plans.',
    image: '/assets/service-track-cover.webp',
    hasLivePreview: false,
    repoRequest: {
      label: 'Request GitHub Access',
      subject: 'GitHub Access Request — ServiceTrack Project',
      note: 'Source code is private and available on request.',
    },
    designOwnershipNote: {
      ownershipTitle: 'End-to-End Design Ownership',
      ownershipText:
        'All 19 production screens, navigation patterns, form interactions, empty/error states, and reusable UI components were designed by me — approaching every flow from both a visual UI and practical UX perspective.',
      feedbackTitle: 'Evaluated & Refined With Real Users',
      feedbackText:
        'After designing the core flows, I reviewed and tested the screens with real users to observe where friction appeared. Their feedback directly shaped clearer status hierarchy, simpler action placement, safer confirmations, and faster day-to-day navigation.',
    },
    metrics: [
      {
        label: 'Production Screens',
        value: '19 Screens',
        note: 'Auth, Dashboard, Clients, Inventory, Billing, Reminders, Analytics, Profile & Plans',
      },
      {
        label: 'Core Modules',
        value: '9 Modules',
        note: 'Connected under a persistent 5-tab mobile navigation shell',
      },
      {
        label: 'User + Admin Views',
        value: 'Dual-Role',
        note: 'Separate owner console & customer mobile app',
      },
    ],
    challenge:
      'Independent technicians and small service businesses often juggle notebooks, spreadsheets, and scattered WhatsApp chats to remember repeat visits, track spare parts, and send bills. The challenge was bringing all of these daily operations into a single mobile app that stays calm, scannable, and effortless to operate on the move.',
    solution:
      'Created a structured, light-first mobile design system using deep operational blue for navigation and high-contrast orange strictly for key revenue actions like New Bill and Confirm Payment. Paired persistent 5-tab navigation with bottom-sheet forms, countdown-based reminders, and clear safety prompts so users never lose context or make accidental mistakes.',
    screens: [
      {
        title: 'Authentication & Session Flow',
        desc: 'Login (with single-device session conflict alerts), Sign Up with optional business logo picker and image compression, and Forgot Password confirmation.',
        iconName: 'ShieldCheck',
      },
      {
        title: 'Dashboard & 5-Tab Shell',
        desc: 'Persistent Home, Clients, Inventory (live low-stock badge), Billing, and Profile navigation. Surfaces low-stock alerts, Today/Month sales, reminders due, and a primary New Bill CTA.',
        iconName: 'LayoutDashboard',
      },
      {
        title: 'Client Directory & Profiles',
        desc: 'Searchable client list with overdue/due-soon badges, full detail screen with service schedule, lifetime value, billing history, and a sticky PDF + New Bill action bar.',
        iconName: 'User',
      },
      {
        title: 'Inventory & Low-Stock Tracking',
        desc: 'Product list with search, stock-status pills, right-aligned SKUs, filtered Low Stock view, detail screen, and bottom-sheet add/edit form with photo upload and stock stepper.',
        iconName: 'Package',
      },
      {
        title: 'Billing & PDF Invoices',
        desc: 'New Bill flow with searchable client picker, date selector, inline quantity steppers capped against live stock, post-bill frequency reset prompt, and shareable invoice PDF detail view.',
        iconName: 'Receipt',
      },
      {
        title: 'Service Reminders & WhatsApp',
        desc: 'Countdown-first hero badges (days overdue, due today, days left), swipe gestures to toggle Active/Sent status, and one-tap WhatsApp follow-up with clipboard fallback.',
        iconName: 'Bell',
      },
      {
        title: 'Business Analytics',
        desc: 'Time-period filter chips with custom date range picker, 5 KPI cards, sales line chart, billing bar chart, top products, inventory overview, top clients, and Excel export action.',
        iconName: 'BarChart2',
      },
      {
        title: 'Profile & Encrypted Backups',
        desc: 'Editable business profile and logo upload with save confirmation, plus a dedicated Backup & Restore screen supporting manual encrypted snapshots, validation, deletion confirmation, and scheduling.',
        iconName: 'Layers',
      },
      {
        title: 'Plans, Gating & UPI Payment',
        desc: 'Monthly/Yearly pricing toggle (Basic, featured Advanced, Pro) paired with contextual locked-feature cards and a UPI QR payment screen with copyable VPA and verification flow.',
        iconName: 'CreditCard',
      },
    ],
    designSystemTokens: {
      typography: [
        'Manrope Bold 700 (Display 28px / 24px)',
        'Manrope SemiBold 600 (Headings 22px / Titles 18px)',
        'Manrope Regular 400 (Body 16px / Secondary 14px)',
        'Manrope Medium 500 (Labels 12px / Buttons 14px)',
      ],
      colors: [
        { name: 'Primary Brand Blue', hex: '#0052CC' },
        { name: 'Action CTA Orange', hex: '#FF6B00' },
        { name: 'Card Surface White', hex: '#FFFFFF' },
        { name: 'App Canvas Surface', hex: '#F5F6F8' },
        { name: 'Border & Divider Rule', hex: '#E2E8F0' },
        { name: 'Primary Text Ink', hex: '#0F172A' },
        { name: 'Secondary Text Slate', hex: '#64748B' },
        { name: 'Success / In Stock Green', hex: '#16A34A' },
        { name: 'Warning / Low Stock Amber', hex: '#F59E0B' },
        { name: 'Alert / Out of Stock Red', hex: '#DC2626' },
      ],
      colorsNote:
        'Primary colors used consistently across the app. Additional supporting tints and shades are also used where needed for states, badges, and borders.',
    },
    keyFindings: [
      'Surface the decision, not the raw data (Reminders): Users had to mentally calculate dates to judge urgency. Leading with bold countdown states ("1 DAY LEFT", "DAYS OVERDUE") turned date-reading into instant prioritization.',
      'Add only the metadata that earns its space (Inventory): Users requested SKU visibility for shelf matching, so SKU was placed consistently along the right edge — keeping product titles clean while supporting fast stock checks.',
      'Cut friction by removing non-essential info (Billing): Extra details inside bill item cards slowed scanning on mobile. Trimming each row to name, quantity stepper, line total, and remove icon kept invoicing calm under time pressure.',
      'Design for real-world edge cases & mistakes (Error Prevention): Added non-blocking fallbacks (Copy Message when WhatsApp is unavailable) and explicit confirmations before irreversible actions (delete, restore, and post-bill service schedule resets).',
      'Known trade-off — clarity over depth on mobile (Next Iteration): To keep core flows simple for solo technicians, features like payment method, GST breakdown, and batch/lot tracking were intentionally left out of v1 — while still giving users the ability to download a specific client’s bill as a PDF and export analytics data to Excel.',
    ],
    proofSectionTitle: 'Interactive Screen Showcase',
    proofSectionSubtitle: '05 · Real App & Admin UI Screenshots',
    proofSectionBadge: 'Designed by Khush Makwana · 13 Screens (Sensitive Data Masked)',
    mobileShowcase: [
      {
        id: 'dashboard',
        title: 'Dashboard Overview',
        module: 'User App · Tab 01',
        group: 'Core App',
        image: '/assets/service-track/dashboard.webp',
        purpose:
          'Gives the business owner a single glance at what needs attention right now — low-stock alerts, daily and monthly revenue, pending service reminders, and a one-tap New Bill CTA.',
        highlights: [
          'Actionable red low-stock banner routes straight to the filtered inventory list',
          'Today vs. This Month sales summary with bold visual separation',
          'Orange New Bill button stands out clearly from blue navigation and View Analysis',
        ],
        feedbackNote:
          'Kept Quick Actions focused on a single primary New Bill button after reviewing daily priorities so the home screen stays uncluttered and scannable.',
        wireframeVariant: 'dashboard',
      },
      {
        id: 'clients',
        title: 'Client Directory',
        module: 'User App · Tab 02',
        group: 'Core App',
        image: '/assets/service-track/clients.webp',
        purpose:
          'Searchable client list displaying contact numbers alongside instant due-status pills so repeat-visit urgency is visible without opening each record.',
        highlights: [
          'Amber "Due soon" vs. blue "Next / Up to date" status badges for quick scanning',
          'Clean search bar at the top plus floating "+" button for fast client entry',
          'Consistent white card elevation over the soft #F5F6F8 canvas',
        ],
        wireframeVariant: 'clients',
      },
      {
        id: 'inventory',
        title: 'Inventory & Stock Alerts',
        module: 'User App · Tab 03',
        group: 'Core App',
        image: '/assets/service-track/inventory.webp',
        purpose:
          'Tracks spare parts and quantities with immediate visual differentiation between In Stock, Low Stock, and Out of Stock items.',
        highlights: [
          'Live red badge count (4) synced directly onto the bottom navigation Inventory icon',
          'Dimmed cards with strikethrough titles clearly identify zero-stock items',
          'Consistent right-aligned SKU labels support quick physical shelf checks',
        ],
        feedbackNote:
          'Users asked for quick SKU visibility while checking inventory, so right-aligned SKU labels were added to every product row for faster stock lookup and verification.',
        wireframeVariant: 'inventory',
      },
      {
        id: 'billing',
        title: 'New Bill & Line Items',
        module: 'User App · Tab 04',
        group: 'Core App',
        image: '/assets/service-track/billing.webp',
        purpose:
          'Makes on-site invoicing fast and error-resistant with searchable client selection, date picker, inline quantity steppers, and live total calculation.',
        highlights: [
          'Clear client card with circular initial avatar, phone number, and quick clear action',
          'Compact +/- quantity steppers and delete icon directly on each line item card',
          'High-contrast total card paired with a clear Submit Bill button',
        ],
        feedbackNote:
          'Trimmed each line-item card down to the essentials — product name, quantity stepper, line total, and remove icon — keeping the billing flow clean and distraction-free.',
        wireframeVariant: 'billing',
      },
      {
        id: 'reminders',
        title: 'Service Reminders',
        module: 'User App · Retention',
        group: 'Core App',
        image: '/assets/service-track/reminders.webp',
        purpose:
          'Turns repeat service schedules into a clear, prioritized action list so upcoming and overdue visits never slip through the cracks.',
        highlights: [
          'Countdown-first hero box ("1 DAY LEFT") with color-coded urgency border',
          'Active status pill plus phone and last-service metadata at a glance',
          'Full-width WhatsApp button launches pre-filled client follow-up messages in one tap',
        ],
        wireframeVariant: 'reminders',
      },
      {
        id: 'profile',
        title: 'Profile & Business Info',
        module: 'User App · Tab 05',
        group: 'Core App',
        image: '/assets/service-track/profile.webp',
        purpose:
          'Centralizes business branding (optional logo upload for invoices), contact info, and locked email identity in a calm single-column form.',
        highlights: [
          'Clear icon-prefixed inputs with helper text explaining the locked email field',
          'One-tap camera badge on the business logo avatar for quick updates',
          'Personal details redacted with neutral demo placeholders for portfolio display',
        ],
        wireframeVariant: 'backup',
      },
      {
        id: 'analytics-overview',
        title: 'Analytics · Sales KPIs',
        module: 'Insights · Overview',
        group: 'Analytics',
        image: '/assets/service-track/analytics-overview.webp',
        purpose:
          'Summarizes revenue, client count, product count, low-stock items, and average bill value above a clean time-series sales chart.',
        highlights: [
          'Top filter chips (Today, This Week, This Month, This Year) update KPIs together',
          'Red alert tint on the Low Stock card draws attention right next to revenue stats',
          'Smooth primary-blue sales line chart keeps dense numbers easy to read',
        ],
        wireframeVariant: 'analytics',
      },
      {
        id: 'analytics-products',
        title: 'Billing & Top Products',
        module: 'Insights · Activity',
        group: 'Analytics',
        image: '/assets/service-track/analytics-products.webp',
        purpose:
          'Shows weekly billing rhythm alongside ranked top-selling products with an instant toggle between Quantity Sold and Sales Generated.',
        highlights: [
          'Weekly bar chart highlights peak billing days clearly with zero visual clutter',
          'Orange active pill toggle makes switching metric views immediately obvious',
          'Horizontal progress bars let owners compare best-sellers proportionally',
        ],
        feedbackNote:
          'Used a crisp 2-option segmented toggle instead of duplicating separate chart cards so the analytics feed stays compact on mobile.',
        wireframeVariant: 'analytics',
      },
      {
        id: 'analytics-inventory',
        title: 'Stock Health & Top Clients',
        module: 'Insights · Live State',
        group: 'Analytics',
        image: '/assets/service-track/analytics-inventory.webp',
        purpose:
          'Ranks the lowest-stock items in ascending order so owners can prioritize replenishment before running out on a job.',
        highlights: [
          'Soft amber and red summary tiles flag low vs. zero-stock counts immediately',
          'Threshold lines and color-coded progress bars show urgency per product',
          'Expandable "Show Top 10" toggle keeps the default view scannable',
        ],
        feedbackNote:
          'Added explicit threshold text below each progress bar so users understand why an item is flagged as Low Stock.',
        wireframeVariant: 'analytics',
      },
      {
        id: 'admin-dashboard',
        title: 'Admin Console Home',
        module: 'Companion Admin App',
        group: 'Admin',
        image: '/assets/service-track/admin-dashboard.webp',
        purpose:
          'Gives the platform owner a focused command hub to manage customer accounts, audit logs, revenue metrics, and admin security separately from the user app.',
        highlights: [
          'High-contrast blue welcome banner establishes authorized admin context',
          'Color-coded icon tiles separate User Management, Audit Logs, Analytics, and Security',
          'Spacious single-column card layout minimizes accidental taps',
        ],
        wireframeVariant: 'dashboard',
      },
      {
        id: 'admin-users',
        title: 'Customer Accounts',
        module: 'Admin · User Management',
        group: 'Admin',
        image: '/assets/service-track/admin-users.webp',
        purpose:
          'Displays all subscriber businesses with live summary counts, plan filters, status badges, and quick access to each customer’s plan details.',
        highlights: [
          'Top count cards track Total Users, Active Subs, and Unassigned accounts',
          'Plan filter chips (All, Basic, Advanced, Pro, Unassigned) narrow large lists fast',
          'Customer names, emails, and phones masked with demo placeholders for privacy',
        ],
        wireframeVariant: 'clients',
      },
      {
        id: 'admin-add-user',
        title: 'Create New User Account',
        module: 'Admin · Onboarding',
        group: 'Admin',
        image: '/assets/service-track/admin-add-user.webp',
        purpose:
          'Streamlines manual account provisioning with business branding upload, required field indicators, and one-tap initial password generation.',
        highlights: [
          'Optional logo upload mirrors the user app profile setup for visual consistency',
          'Built-in "Generate New" action with visibility toggle speeds up onboarding',
          'Generated password masked cleanly for public portfolio presentation',
        ],
        wireframeVariant: 'backup',
      },
      {
        id: 'admin-user-details',
        title: 'Subscription & Plan Control',
        module: 'Admin · Account Detail',
        group: 'Admin',
        image: '/assets/service-track/admin-user-details.webp',
        purpose:
          'Allows instant tier upgrades and billing-cycle changes per customer, paired with historical revenue analytics directly underneath.',
        highlights: [
          'Dropdown tier selector + orange Monthly/Yearly toggle with immediate confirmation CTA',
          'Time-filtered revenue KPIs give context on how actively the business uses the app',
          'Customer identifiers masked with demo placeholders for portfolio privacy',
        ],
        wireframeVariant: 'plans',
      },
    ],
    todoPlaceholders: [],
  },

  {
    id: '03',
    slug: 'preed-financial-intelligence',
    title: 'Preed · Financial Intelligence',
    shortTitle: 'Preed · Financial App',
    subtitle: 'AI-Powered Stock Prediction & Algorithmic Market Intelligence Platform',
    tagline: 'UI/UX Case Study',
    category: 'UI/UX Design',
    template: 'design',
    role: 'Lead UI/UX Designer & Frontend Engineer',
    date: '2024',
    tools: ['TypeScript', 'React.js', 'JavaScript', 'CSS Design Tokens', 'UI/UX Design', 'Data Visualization'],
    summary:
      'An AI-powered stock prediction web interface designed and built directly in TypeScript and React — without Figma. Created for a client, the project combines algorithmic signal analysis, live portfolio tracking, and multi-stock comparison in a dark-mode-first financial UI. Only the frontend UI is showcased and shared publicly; the full live application relies on paid market APIs and remains private for the client.',
    archivedParagraph:
      'Designed directly in code rather than Figma: translated information architecture straight into modular TypeScript and React components, responsive data tables, and financial charts. Because the live app depends on paid APIs and was delivered for a client, it is not hosted publicly.',
    seoTitle: 'Preed Financial Intelligence | Khush Makwana UI/UX Case Study',
    seoDescription:
      'UI/UX design and frontend case study for Preed: A client financial intelligence UI designed directly in TypeScript and React with algorithmic signal analysis and portfolio views.',
    image: '/assets/preed1.png',
    githubUrl: 'https://github.com/iamkhush30/preed',
    availabilityNote: 'Client project · UI only (full app uses paid APIs)',
    hasLivePreview: false,
    designOwnershipNote: {
      ownershipTitle: 'Designed Directly in Code (No Figma)',
      ownershipText:
        'Every layout, component, signal hierarchy, table structure, and chart view was designed and engineered directly in TypeScript and React rather than starting from a Figma file.',
      feedbackTitle: 'Client Project · UI-Only Showcase',
      feedbackText:
        'This repository and case study cover the frontend UI only. The complete live application relies on paid third-party APIs and was built for a client, so the live app is not open for free public use.',
    },
    metrics: [
      { label: 'Prediction Accuracy', value: '87.5%', note: 'Verified across 24 logged prediction events' },
      { label: 'Core Modules', value: '5 Screens', note: 'Analysis, Dashboard, Portfolio, Compare, Logs' },
      { label: 'Design System', value: '28 Tokens', note: 'Curated colors, typography scales, spacing, & radius' },
    ],
    challenge:
      'Retail investors are often overwhelmed by cluttered financial dashboards, arcane signals, and opaque algorithmic predictions. The core challenge was distilling complex algorithmic signals and Indian market equity data into clear, actionable, confident recommendations without stripping away essential analytical depth.',
    solution:
      'Created a structured, dark-mode-first modular design system with high-contrast data visualization, clear BUY/HOLD/SELL signal hierarchies with confidence scoring, and dedicated workspaces for single-stock deep dives, portfolio tracking, and multi-asset comparisons.',
    screens: [
      {
        title: 'Prediction Analysis',
        desc: 'Core signal input engine returning BUY / HOLD / SELL recommendations with multi-factor confidence scoring, price targets, and algorithmic rationale.',
        iconName: 'BarChart2',
      },
      {
        title: 'Market Overview & Dashboard',
        desc: 'Comprehensive command center featuring top market gainers, active signals, portfolio snapshot, and real-time market sentiment telemetry.',
        iconName: 'LayoutDashboard',
      },
      {
        title: 'Portfolio Tracker',
        desc: 'Live tracking of active investments, portfolio valuation (₹54,309.1+), realized returns, and a candidate watchlist of analyzed stocks ready for entry.',
        iconName: 'Briefcase',
      },
      {
        title: 'Stock Comparison Matrix',
        desc: 'Side-by-side comparative analytics evaluating confidence, technical indicators (RSI, MACD), sentiment, and Kelly Criterion allocation sizing.',
        iconName: 'ArrowLeftRight',
      },
      {
        title: 'Prediction Logs & Audit History',
        desc: 'Audited chronological ledger tracking predictions vs actual outcomes, historical variance, accuracy rates (87.5%), and one-click CSV export.',
        iconName: 'FileText',
      },
    ],
    designSystemTokens: {
      typography: [
        'Inter Bold (Headings & Metrics)',
        'Inter Medium (UI Controls & Table Data)',
        'Inter Regular (Body & Subtitles)',
      ],
      colors: [
        { name: 'Dark Surface', hex: '#0B1326' },
        { name: 'Primary Blue', hex: '#2563EB' },
        { name: 'Bullish Green', hex: '#10B981' },
        { name: 'Hold Deep Blue', hex: '#1E3A8A' },
        { name: 'Return Amber', hex: '#F59E0B' },
        { name: 'Metric Purple', hex: '#A855F7' },
      ],
      tokensCount: 28,
      colorsNote:
        'Primary colors shown here from the broader 28-token design system. Additional supporting shades, opacity variants, and chart tones are used across dashboards and tables.',
    },
    keyFindings: [
      'Multi-factor confidence scoring (Sentiment, Technical, Fundamental) builds significantly higher user trust than a standalone target price.',
      'A dark-mode-first table architecture with sticky column headers and high-contrast badges allows rapid scanning across volatile market sessions.',
      'Clear position-sizing recommendations (Kelly Criterion, Fixed Fraction) help retail users manage downside risk alongside predictions.',
    ],
    proofSectionTitle: 'Production Interface',
    proofSectionSubtitle: '05 · Code Implementation & Visual Proof',
    proofSectionBadge: 'Built with React.js & JavaScript · Production Frontend Architecture',
    proofScreens: [
      {
        title: 'Dashboard',
        desc: 'Production dashboard view featuring multi-factor Signal Analysis (BUY 59%), available signal indicators (High Potential, Momentum Breakout), and algorithmic confidence factor progress metrics.',
        image: '/assets/preed/preed-dashboard.png',
        highlights: [
          'Recharts algorithmic Signal Analysis with confidence weighting',
          'Confidence factor metrics: Sentiment (32%), Technical (15%), & Fundamental (12%)',
          'Algorithmic recommendation rationale with priority tagging',
        ],
      },
      {
        title: 'Portfolio Tracker',
        desc: 'Real-time portfolio management view tracking overall portfolio valuation (₹54,309.1), total invested capital (₹50,000), total returns (+₹4,309.1), 95.0% prediction accuracy, and analyzed equity candidate table.',
        image: '/assets/preed/preed-portfolio-tracker.png',
        highlights: [
          'Dynamic KPI summary cards: Portfolio Value, Invested Capital, & Returns',
          'Analyzed stock candidate queue with direct BUY execution actions',
          'Historical tracking and performance metrics for active holdings',
        ],
      },
      {
        title: 'Stock Detailed Comparison',
        desc: 'Side-by-side comparative financial matrix evaluating Reliance, TCS, and Infosys across 12 quantitative metrics including Kelly Criterion position sizing, trend predictions, and sentiment scores.',
        image: '/assets/preed/preed-stock-comparison.png',
        highlights: [
          'Multi-asset comparative table across 12 quantitative dimensions',
          'Mathematical position sizing formulas (Kelly Criterion & Fixed Fraction)',
          'Dynamic stock selection chips supporting up to 6 simultaneous equities',
        ],
      },
    ],
    todoPlaceholders: [],
  },

  {
    id: '08',
    slug: 'mobile-fitness-app',
    title: 'Mobile Fitness App',
    hideScreenCount: true,
    shortTitle: 'Mobile Fitness App',
    subtitle: 'Warm Editorial Outdoor & Workout Tracking App Designed From Wireframe to UI in Figma',
    tagline: 'Mobile UI/UX Case Study',
    category: 'UI/UX Design',
    template: 'design',
    role: 'UI/UX Designer',
    date: '2026',
    tools: ['Figma', 'Wireframing', 'Mobile UI/UX', 'Design Systems', 'User Flows', 'Edge-Case States'],
    summary:
      'An outdoor and workout tracking app designed from initial wireframes to high-fidelity mobile screens and dialog states in Figma. Across 29 full app screens and 39 modal/feedback overlays, the experience covers onboarding, body-metric setup, daily calorie trends, training schedules, live GPS run tracking, strength interval timers, activity history, and real-world error recovery. I designed every screen, state, and component end to end.',
    archivedParagraph:
      'Built around a Warm Editorial / Earthy Minimalist visual direction — soft parchment cream, deep forest green, terracotta accents, and subtle topographic contour art — giving today’s fitness audience a quieter, low-pressure alternative to loud dark-mode tracker apps.',
    seoTitle: 'Mobile Fitness App UI/UX | Khush Makwana Case Study',
    seoDescription:
      'UI/UX case study for a mobile fitness and outdoor run-tracking app designed in Figma — featuring warm editorial minimalism, 29 screens, 39 dialog/state overlays, live GPS tracking, and clear editorial typography.',
    image: '/assets/fitness-app-cover-final.webp',
    hasLivePreview: false,
    repoRequest: {
      label: 'Request Figma Access',
      subject: 'Figma Access Request — Mobile Fitness App',
      note: 'Full Figma file (29 screens + 39 dialogs & states) available on request.',
    },
    designOwnershipNote: {
      ownershipTitle: 'End-to-End Design Ownership',
      ownershipText:
        'All 29 mobile screens, 39 dialog/snackbar overlays, topographic route motifs, reusable buttons, charts, and navigation patterns were wireframed and designed by me from scratch in Figma — focusing equally on visual craft and practical everyday usability.',
      feedbackTitle: 'Built for Today’s Audience',
      feedbackText:
        'Rather than copying aggressive neon gym-tracker tropes, the warm cream and forest-green palette speaks to Gen Z and Millennial runners who prefer low-fatigue, uncluttered tools — turning workouts into an inviting daily fitness companion.',
    },
    metrics: [
      {
        label: 'Figma Screens',
        value: '29 Screens',
        note: 'Auth, onboarding, dashboard, calendar, GPS map, timer, stats & settings',
      },
      {
        label: 'Dialog & State Frames',
        value: '39 Overlays',
        note: 'Permissions, GPS loss, pause/discard guardrails, loaders & pickers',
      },
      {
        label: 'Visual Direction',
        value: 'Warm Editorial',
        note: 'Earthy minimalist palette built for easy everyday legibility',
      },
    ],
    challenge:
      'Most modern fitness apps overload users with dark neon dashboards, noisy gamification, and anxious streak alerts. At the same time, outdoor runners and casual lifters still need dependable core tools: quick onboarding, clear schedules, trustworthy GPS tracking, and graceful handling when location signals drop or sessions pause.',
    solution:
      'Designed an organic, warm-editorial mobile interface anchored on parchment cream (#F5EEE0), deep forest green (#314536), and restrained terracotta highlights (#A64327). Paired editorial serif numerals with clean sans-serif controls, floating bottom-dock navigation, tactile ruler pickers, and a full system of clear confirmation and error-recovery dialogs.',
    screens: [
      {
        title: 'Auth, Guest Access & Recovery',
        desc: 'Splash, Welcome (with Guest mode), Login, Register, Forgot Password, 4-digit OTP Verification, Reset Password, and Success confirmation — unified by subtle topographic route art.',
        iconName: 'LogIn',
      },
      {
        title: 'Tactile Onboarding Flow',
        desc: 'Step-by-step setup with lb/kg weight ruler, inches/cm height ruler, and card-based training goal selector with clear progress indicators.',
        iconName: 'Ruler',
      },
      {
        title: 'Home Dashboard & Notifications',
        desc: 'Personalized greeting, weekly calorie area curve with peak tooltip, today’s schedule with one-tap Start CTA, floating dark capsule dock, and upcoming-workout banner.',
        iconName: 'LayoutDashboard',
      },
      {
        title: 'Training Calendar & Scheduling',
        desc: 'Compact weekly strip paired with color-coded run and strength cards so upcoming sessions read at a glance and can be rescheduled easily.',
        iconName: 'Calendar',
      },
      {
        title: 'Live GPS Run & Strength Timers',
        desc: 'OpenStreetMap-styled live run tracker with distance, start time, duration, and calories, alongside a circular interval countdown screen for bodyweight strength workouts.',
        iconName: 'MapPin',
      },
      {
        title: 'Statistics, History & Settings',
        desc: 'Day/Week/Month calorie bar chart highlighting peak days, filterable Activity History log, Account/Profile controls, Notification toggles, and Help & Support FAQ.',
        iconName: 'BarChart2',
      },
    ],
    designSystemTokens: {
      typography: [
        'Editorial Display Serif (Headings & Hero Numerals)',
        'Geometric Sans-Serif Medium (CTAs, Tabs & Pickers)',
        'Geometric Sans-Serif Regular (Body, Cards & Lists)',
      ],
      colors: [
        { name: 'App Canvas Cream', hex: '#F5EEE0' },
        { name: 'Primary Forest Green', hex: '#314536' },
        { name: 'Editorial Heading Ink', hex: '#2A3528' },
        { name: 'Body Copy Earth Brown', hex: '#594A3B' },
        { name: 'Warm Sand Border', hex: '#DCC6A8' },
        { name: 'Card Frame Tan', hex: '#C6AD8F' },
        { name: 'Terracotta Accent', hex: '#A64327' },
        { name: 'Warm Clay Tint', hex: '#F1D5BD' },
        { name: 'Soft Sage Chip', hex: '#DCE5D5' },
      ],
      colorsNote:
        'Primary colors used consistently across the app and dialogs. Subtle supporting tints and shades are also used where needed for elevation, chart bars, and borders.',
    },
    keyFindings: [
      '39 overlays built from one reusable component: Permissions, pickers, loading cards, and error prompts all share the same container, font pairing, border, and stacked pill buttons. In Flutter or React Native, that means engineers only build one configurable modal component instead of 39 custom layouts—faster to ship and easier to keep consistent.',
      'Thumb-zone ergonomics (Fitts’s Law): On the live map, the oversized pause button sits on the card seam for one-handed taps mid-run—similar to how Strava and Nike Run Club anchor large pause controls in the lower screen area.',
      'The ruler picker trade-off (Weight / Height): Using a draggable ruler avoids opening the mobile keyboard and jumping the layout around. The trade-off is slower jumps for big value changes and accessibility—so the design pairs it with list-based picker sheets (Choose weight / Choose height) as a clean fallback.',
      'Why this palette: I went with warm cream (#F5EEE0) to reduce eye glare, forest green (#314536) for trust and main actions, and terracotta (#A64327) only for highlights, active dates, and warnings—so every color has one clear job.',
      'Low-friction entry & clear state (Recognition): Guest access lets new users explore before registering, and modal dialogs clearly state what transfers or stays saved.',
      'Readable status & accessibility: The upcoming-workout banner surfaces timely info without blocking Home, Statistics adds a one-line chart takeaway, and Settings follows the device’s text-size preference.',
      'Faster glancing with two font roles, not extra boxes: Using serif only for headlines and key numbers (62, 2.0 km, Aug 2026) and sans-serif for labels lets your eye find the main metric in under a second—without adding extra dividers, badges, or loud colors to force hierarchy.',
    ],
    proofSectionTitle: 'Curated Screen & Dialog Showcase',
    proofSectionSubtitle: '05 · Selected High-Fidelity Screens & States',
    mobileShowcaseConfig: {
      screenAspectRatio: '390 / 844',
      screenFit: 'contain',
      screenCanvasBg: '#F5EEE0',
      accentColor: '#314536',
      showHomeIndicator: true,
    },
    mobileShowcase: [
      {
        id: 'splash',
        title: 'Splash Screen',
        module: 'Auth · Entry',
        group: 'Auth & Setup',
        image: '/assets/fitness-app/splash.webp',
        purpose:
          'Sets the outdoor brand tone immediately with the editorial headline, compact forest-green emblem, and delicate topographic trail illustration.',
        highlights: [
          'Single clear focal point without cluttered promotional banners',
          'Dashed terracotta route path visually introduces the journey concept',
        ],
        wireframeVariant: 'auth',
      },
      {
        id: 'login',
        title: 'Login Screen',
        module: 'Auth · Sign In',
        group: 'Auth & Setup',
        image: '/assets/fitness-app/login.webp',
        purpose:
          'Keeps returning-user sign-in fast and uncluttered with rounded outlined fields, password visibility toggle, and clear account recovery navigation.',
        highlights: [
          'Circular forest-green back button mirrors the app-wide navigation pattern',
          'Subtle terracotta underline highlights Forgot Password and Register Now',
        ],
        wireframeVariant: 'auth',
      },
      {
        id: 'weight',
        title: 'Weight Ruler Picker',
        module: 'Onboarding · Step 01',
        group: 'Auth & Setup',
        image: '/assets/fitness-app/weight.webp',
        purpose:
          'Replaces tedious keyboard typing with a tactile horizontal ruler and instant lb/kg segmented switch.',
        highlights: [
          '3-step progress bar uses terracotta to highlight the active onboarding stage',
          'Oversized editorial serif numeral (62) remains legible at arm’s length',
        ],
        wireframeVariant: 'ruler',
      },
      {
        id: 'options',
        title: 'Training Goal Selector',
        module: 'Onboarding · Step 03',
        group: 'Auth & Setup',
        image: '/assets/fitness-app/options.webp',
        purpose:
          'Captures the user’s primary fitness focus through four scannable option cards instead of dense dropdown menus.',
        highlights: [
          'Selected card shifts to warm clay fill with terracotta border and checkmark',
          'Primary pill CTA switches cleanly to Start Now on the final step',
        ],
        wireframeVariant: 'target',
      },
      {
        id: 'home',
        title: 'Home Dashboard',
        module: 'Core App · Tab 01',
        group: 'Core & Plan',
        image: '/assets/fitness-app/home.webp',
        purpose:
          'Summarizes weekly calorie burn and today’s planned sessions on one airy screen with zero dashboard clutter.',
        highlights: [
          'Smooth area chart highlights the active day (Fri · 505 cal) with a dark floating tooltip',
          'Warm-up run card pairs timeline dot hierarchy with a single primary Start button',
          'Floating dark forest-green bottom dock uses a cream circle for the active tab',
        ],
        wireframeVariant: 'dashboard',
      },
      {
        id: 'notification',
        title: 'Upcoming Workout Banner',
        module: 'Core App · Alert State',
        group: 'Core & Plan',
        image: '/assets/fitness-app/notification.webp',
        purpose:
          'Demonstrates how a time-sensitive workout reminder appears cleanly inside the home screen without interrupting the entire viewport.',
        highlights: [
          'High-contrast forest-green banner surface stands out clearly over cream canvas',
          'Displays workout name, time (4:00 PM), sets/reps metadata, and dismiss handle',
        ],
        wireframeVariant: 'reminders',
      },
      {
        id: 'schedule',
        title: 'Training Calendar',
        module: 'Core App · Tab 02',
        group: 'Core & Plan',
        image: '/assets/fitness-app/schedule.webp',
        purpose:
          'Combines a compact monthly/weekly date strip with daily session cards so users can review their training rhythm at a glance.',
        highlights: [
          'Selected date (Fri, 7) pops clearly inside a solid terracotta badge',
          'Color-coded icon tiles distinguish outdoor runs from bodyweight strength sessions',
        ],
        wireframeVariant: 'calendar',
      },
      {
        id: 'map',
        title: 'Live GPS Run Tracker',
        module: 'Active Workout · Outdoor',
        group: 'Tracking & Stats',
        image: '/assets/fitness-app/map.webp',
        purpose:
          'Core outdoor centerpiece combining an OpenStreetMap-styled live route map with unmistakable distance, time, calorie, and pause controls.',
        highlights: [
          'Floating top bar keeps route goal visible while a cream bottom card anchors live metrics',
          'Large circular pause button sits within easy one-thumb reach at the map/card seam',
          'Subtle terracotta polyline traces the sample Pune route (Shivajinagar to Shaniwar Wada)',
        ],
        wireframeVariant: 'map',
      },
      {
        id: 'statistics',
        title: 'Your Statistics',
        module: 'Insights · Tab 03',
        group: 'Tracking & Stats',
        image: '/assets/fitness-app/statistics.webp',
        purpose:
          'Translates workout logs into simple, readable calorie trends with instant Day, Week, and Month switching.',
        highlights: [
          'Muted clay bars frame the peak Thursday terracotta bar for instant pattern recognition',
          'Top-right weekly average summary pairs with a direct Activity History shortcut',
          'Activity at a glance card summarizes the chart in one plain-language sentence',
        ],
        wireframeVariant: 'analytics',
      },
      {
        id: 'activity-history',
        title: 'Activity History Log',
        module: 'Insights · Training Log',
        group: 'Tracking & Stats',
        image: '/assets/fitness-app/activity-history.webp',
        purpose:
          'Gives users a clean, filterable archive of completed runs and strength sessions with monthly totals upfront.',
        highlights: [
          'Segmented filter pills (All workouts, Runs, Strength) narrow logs effortlessly',
          'Aug at a glance card separates total sessions (sage) and total time (warm clay)',
        ],
        wireframeVariant: 'history',
      },
      {
        id: 'settings',
        title: 'Settings & Profile',
        module: 'Account · Tab 04',
        group: 'Tracking & Stats',
        image: '/assets/fitness-app/settings.webp',
        purpose:
          'Centralizes member stats, account preferences, notifications, accessibility text size, and support inside a single clean scroll.',
        highlights: [
          'Compact height and weight badge pill surfaces key profile stats beneath the avatar',
          'Hairline-grouped rows separate App Settings, Text Size, and Help & Support cleanly',
        ],
        wireframeVariant: 'settings',
      },
    ],
    dialogShowcase: {
      eyebrow: 'Edge-Case & Feedback System',
      title: 'Key Dialogs & Snackbars (3 of 39)',
      subtitle:
        'A focused preview of the 39 interactive modals, pickers, loading states, and recovery prompts designed in Figma to keep outdoor sessions predictable when permissions, GPS, or pauses happen.',
      moreLink: {
        label: 'Request All 39 Dialogs & Figma',
        href: `mailto:${siteConfig.links.email}?subject=${encodeURIComponent('Figma Access Request — Mobile Fitness App (Dialogs & Screens)')}`,
      },
      items: [
        {
          id: 'allow-location',
          title: 'Allow Location?',
          tag: 'Permission',
          image: '/assets/fitness-app/allow-location-dialog.webp',
          desc: 'Explains plainly why location is needed before triggering the system prompt, setting clear expectations when access is declined.',
        },
        {
          id: 'gps-lost',
          title: 'GPS Signal Lost',
          tag: 'Error Recovery',
          image: '/assets/fitness-app/gps-lost-dialog.webp',
          desc: 'Reassures runners mid-session that previously recorded distance is safe while offering clear Try again or Keep session open paths.',
        },
        {
          id: 'run-paused',
          title: 'Run Paused',
          tag: 'Session Control',
          image: '/assets/fitness-app/run-paused-dialog.webp',
          desc: 'Separates Resume, Finish, and destructive Discard actions clearly — using terracotta text solely on the irreversible discard option.',
        },
      ],
    },
    todoPlaceholders: [],
  },

  {
    id: '07',
    slug: 'smartwatch-ui-design',
    title: 'Smartwatch OS · Wearable UI Design',
    hideScreenCount: true,
    shortTitle: 'Smartwatch UI',
    subtitle: '19-Screen Dark-Mode Smartwatch Interface Designed in Figma',
    tagline: 'Wearable UI/UX Case Study',
    category: 'UI/UX Design',
    template: 'design',
    role: 'UI/UX Designer',
    tools: ['Figma', 'Wearable UI/UX', 'Design Systems', 'OLED Dark UI', 'Iconography'],
    summary:
      'A 19-screen smartwatch interface system designed in Figma covering everyday wrist interactions — from watch face, weather, calendar, and health tracking to alarms, tasks, calls, messaging, voice assistance, and connectivity states. I designed every screen end to end for small OLED displays.',
    archivedParagraph:
      'Focused on glanceability and comfort on a tiny display: true-black OLED backgrounds that blend with the bezel, oversized numeric readouts, circular touch targets built for moving thumbs, and color-coded accents so each app reads instantly without hunting for labels.',
    seoTitle: 'Smartwatch OS UI Design | Khush Makwana UI/UX Case Study',
    seoDescription:
      'UI/UX case study for a 19-screen dark-mode smartwatch interface designed in Figma — featuring watch face, fitness tracking, alarms, tasks, calling, voice assistant, and connectivity states.',
    image: '/assets/smartwatch-ui-cover.png',
    hasLivePreview: false,
    repoRequest: {
      label: 'Request Figma Access',
      subject: 'Figma Access Request — Smartwatch UI Design',
      note: 'Figma source file available on request.',
    },
    designOwnershipNote: {
      ownershipTitle: 'End-to-End Design Ownership',
      ownershipText:
        'All 19 smartwatch screens, layout structures, status indicators, empty/disconnected states, and reusable UI components were designed by me in Figma — built from scratch with both visual clarity and practical wrist ergonomics in mind.',
    },
    metrics: [
      {
        label: 'Designed Screens',
        value: '19 Screens',
        note: 'Watch face, fitness, productivity, calls, voice & connectivity states',
      },
      {
        label: 'Functional Modules',
        value: '6 Modules',
        note: 'Color-coded accents for instant app recognition on OLED displays',
      },
      {
        label: 'Target Platform',
        value: 'Wearable UI',
        note: 'Built for quick glanceability and circular thumb-friendly targets',
      },
    ],
    challenge:
      'A smartwatch gives you only a small square of screen and a couple of seconds of attention. Shrinking phone layouts onto the wrist creates tiny tap targets, cluttered text, and hard-to-read charts. The challenge was covering everyday apps — health, scheduling, communication, utilities, and navigation — while keeping each screen calm, legible, and usable in one quick glance.',
    solution:
      'Designed a dark-mode-first wearable UI system anchored on true OLED black (#000000) with elevated dark cards (#242424) for lists and keypads. Paired bold centered numerals with circular hit targets and dedicated module accent colors (red for heart rate and tasks, orange for alarms, blue for settings and music, green for calls and messages) so users recognize context immediately.',
    screens: [
      {
        title: 'Watch Face, Weather & Calendar',
        desc: 'Layered mountain-and-sun clock face over OLED black, minimal weather readout with sun icon and city label, and a monthly calendar grid with a circular active-day highlight.',
        iconName: 'Watch',
      },
      {
        title: 'Fitness & Health Telemetry',
        desc: 'Walking activity progress ring (42%), steps trend area chart with swipe pagination, and a high-contrast heart rate BPM visualizer with alternating pulse bars.',
        iconName: 'HeartPulse',
      },
      {
        title: 'Alarms, Tasks & System Controls',
        desc: 'Toggle-based alarm list with clear active/muted hierarchy, quick checkbox task manager with badge counters, honeycomb app launcher, and dot-coded Settings rows.',
        iconName: 'AlarmClock',
      },
      {
        title: 'Calculator & Music Player',
        desc: '4×4 circular keypad calculator with a live expression readout, paired with a distraction-free music player featuring core playback and quick utility icons.',
        iconName: 'Calculator',
      },
      {
        title: 'Calls, Dialer & Empty States',
        desc: 'Incoming and outgoing call screens with color-coded Answer/Decline actions, a circular numeric dialer, plus clean empty states for Messages and Contacts.',
        iconName: 'Phone',
      },
      {
        title: 'Voice Assistant & Connectivity',
        desc: 'Waveform-led voice assistant prompt paired with a clear Bluetooth disconnected state diagram linking phone and watch.',
        iconName: 'Mic',
      },
    ],
    designSystemTokens: {
      typography: [
        'Geometric Sans Bold (Large Time, Temp & BPM Readouts)',
        'Geometric Sans SemiBold (Module Headers & Call Labels)',
        'Geometric Sans Medium (List Rows, Controls & Keypad)',
        'Geometric Sans Regular (Empty States & Secondary Labels)',
      ],
      colors: [
        { name: 'OLED Screen Black', hex: '#000000' },
        { name: 'Card & Keypad Grey', hex: '#242424' },
        { name: 'Primary Text White', hex: '#FFFFFF' },
        { name: 'Primary Accent Blue', hex: '#333FFF' },
        { name: 'Action & Call Green', hex: '#2EFD00' },
        { name: 'Health & Alert Red', hex: '#FF0000' },
      ],
      colorsNote:
        'Primary colors used consistently across the smartwatch interface. Subtle supporting tints and shades are also used where needed for gradients, artwork, and inactive states.',
    },
    keyFindings: [
      'One primary job per screen keeps wrist interactions fast: Combining multiple metrics or actions on a watch face slows scanning. Separating weather, steps, walking goal, and heart rate into single-focus swipeable cards made every value readable at arm’s length.',
      'Module-level color coding reduces reading effort: Giving alarms (orange), tasks and heart rate (red), settings (blue), and communication (green) distinct accents helped users recognize which app they were in without scanning headers.',
      'Circular touch targets suit small-screen ergonomics: Across the calculator, dialer, call controls, and task toolbar, evenly spaced circular buttons minimized mis-taps compared with dense rectangular grids.',
      'Visual contrast guides priority automatically: Dimming inactive alarms and separating bright active controls from #242424 list surfaces let users tell what is enabled at a glance.',
    ],
    proofSectionTitle: 'Interactive Screen Showcase',
    proofSectionSubtitle: '05 · Interactive Smartwatch UI Showcase',
    proofSectionBadge: 'Designed by Khush Makwana · 19 Live Screens in Figma',
    watchShowcase: [
      {
        id: 'watch-face',
        title: 'Watch Face',
        module: 'Screen 01 · Home',
        group: 'Glanceable',
        image: '/assets/smart-watch/face.svg',
        accentColor: '#C96A3B',
        icon: 'watch',
        purpose:
          'Primary home clock designed for instant time and date readability over a calm, layered landscape illustration.',
        highlights: [
          'Bold centered time readout above compact day and date text',
          'Warm terracotta, muted green, and cream mountain-and-sun artwork adds character while keeping the layout serene',
          'Slightly dimmed wallpaper over true OLED black preserves clear text contrast inside the rounded bezel',
        ],
      },
      {
        id: 'weather',
        title: 'Weather Overview',
        module: 'Screen 02 · Glanceable',
        group: 'Glanceable',
        image: '/assets/smart-watch/default%20screen.svg',
        accentColor: '#FFC300',
        icon: 'sun',
        purpose:
          'Delivers the current condition, temperature, and city name in one glance without cluttering the screen with forecast tables.',
        highlights: [
          'High-contrast yellow sun outline anchors the screen visually',
          'Oversized temperature numeral leads above a subtle city label on OLED black',
        ],
      },
      {
        id: 'calendar',
        title: 'Monthly Calendar',
        module: 'Screen 03 · Schedule',
        group: 'Glanceable',
        image: '/assets/smart-watch/calender.svg',
        accentColor: '#4F46E5',
        icon: 'calendar',
        purpose:
          'Provides a compact monthly grid so users can check dates and jump between months directly from the wrist.',
        highlights: [
          'Chevron arrows frame the month header with single-letter weekday labels for tight spacing',
          'Active date highlighted inside a solid circular blue badge',
        ],
      },
      {
        id: 'walking-activity',
        title: 'Walking Activity Ring',
        module: 'Screen 04 · Fitness',
        group: 'Health',
        image: '/assets/smart-watch/walking%20activity.svg',
        accentColor: '#3B82F6',
        icon: 'activity',
        purpose:
          'Visualizes daily walking progress with a single circular ring and percentage so goal completion registers immediately.',
        highlights: [
          'Blue-and-red progress arc stands clearly against the light track',
          'Large centered percentage eliminates the need to read sub-labels',
          'Consistent month switcher keeps fitness history navigable',
        ],
      },
      {
        id: 'steps-trend',
        title: 'Steps Counter & Chart',
        module: 'Screen 05 · Fitness',
        group: 'Health',
        image: '/assets/smart-watch/today%27s%20step.svg',
        accentColor: '#EF4444',
        icon: 'footprints',
        purpose:
          'Pairs the total step count with a simple trend chart to show daily movement rhythm at a glance.',
        highlights: [
          'Bold numeric total leads above a sharp trend line and red-to-black gradient fill',
          '3-dot pagination indicator signals adjacent swipeable health cards',
        ],
      },
      {
        id: 'heart-rate',
        title: 'Heart Rate Monitor',
        module: 'Screen 06 · Health',
        group: 'Health',
        image: '/assets/smart-watch/BPM.svg',
        accentColor: '#FF0000',
        icon: 'heart',
        purpose:
          'Displays current BPM alongside alternating vertical pulse bars so intensity reads immediately during movement.',
        highlights: [
          'Alternating white and vibrant red capsule bars convey rhythm cleanly',
          'Oversized BPM readout stays legible even while exercising',
          '3-dot pagination links seamlessly with companion fitness views',
        ],
      },
      {
        id: 'alarms',
        title: 'Alarms List',
        module: 'Screen 07 · Productivity',
        group: 'System',
        image: '/assets/smart-watch/alarm.svg',
        accentColor: '#FF9500',
        icon: 'alarm',
        purpose:
          'Scrollable dark card list that separates active alarms from disabled ones using clear contrast and toggle states.',
        highlights: [
          'Orange module header pairs with rounded #242424 cards for generous spacing',
          'Muted typography and dimmed switch clearly differentiate OFF states',
        ],
      },
      {
        id: 'my-tasks',
        title: 'My Tasks',
        module: 'Screen 08 · Productivity',
        group: 'System',
        image: '/assets/smart-watch/task.svg',
        accentColor: '#FF0000',
        icon: 'tasks',
        purpose:
          'Lightweight checklist for viewing upcoming reminders and adding new tasks without typing-heavy chrome.',
        highlights: [
          'Top action row groups count badge, reminder bell, and filled add button',
          'Red-outlined pill rows keep focus strictly on pending items',
          'Simple square checkboxes provide clear tap targets on the wrist',
        ],
      },
      {
        id: 'app-launcher',
        title: 'App Launcher Grid',
        module: 'Screen 09 · Navigation',
        group: 'System',
        image: '/assets/smart-watch/menu.svg',
        accentColor: '#60A5FA',
        icon: 'grid',
        purpose:
          'Compact circular cluster of app icons designed for fast visual scanning and quick launching on a rounded watch face.',
        highlights: [
          'Honeycomb grouping concentrates primary apps toward the screen center',
          'True black background keeps rounded app icons crisp and distinct',
        ],
      },
      {
        id: 'settings',
        title: 'Settings Menu',
        module: 'Screen 10 · System',
        group: 'System',
        image: '/assets/smart-watch/settings.svg',
        accentColor: '#2094FA',
        icon: 'settings',
        purpose:
          'Organizes core device controls into single-column cards with colored indicator dots for fast recognition.',
        highlights: [
          'Color-coded dots map to General, Do Not Disturb, Airplane Mode, and Cellular',
          'Tall full-width rows make tapping reliable while moving',
        ],
      },
      {
        id: 'calculator',
        title: 'Calculator',
        module: 'Screen 11 · Utility',
        group: 'Utilities',
        image: '/assets/smart-watch/calculator.svg',
        accentColor: '#94A3B8',
        icon: 'calculator',
        purpose:
          'Handles quick everyday calculations with a compact 4×4 circular keypad and a high-contrast expression readout.',
        highlights: [
          'Right-aligned live equation stays visible above the keypad',
          'Evenly spaced circular dark-grey buttons avoid accidental edge taps',
        ],
      },
      {
        id: 'music-player',
        title: 'Music Player',
        module: 'Screen 12 · Media',
        group: 'Utilities',
        image: '/assets/smart-watch/music.svg',
        accentColor: '#333FFF',
        icon: 'music',
        purpose:
          'Strips playback down to track identity, primary transport buttons, and four quick utility icons.',
        highlights: [
          'Centered previous, pause, and next icons prioritize one-tap control',
          'Bottom row tucks queue, volume, repeat, and favorite actions neatly',
        ],
      },
      {
        id: 'messages-empty',
        title: 'Messages (Empty State)',
        module: 'Screen 13 · Comms',
        group: 'Comms',
        image: '/assets/smart-watch/message.svg',
        accentColor: '#338530',
        icon: 'messages',
        purpose:
          'Gives clear, calm confirmation when there are no unread threads instead of leaving a blank black screen.',
        highlights: [
          'Muted green header and outlined double-bubble icon signal messaging at a glance',
          'Short, plain empty label prevents confusion',
        ],
      },
      {
        id: 'incoming-call',
        title: 'Incoming Call',
        module: 'Screen 14 · Calling',
        group: 'Comms',
        image: '/assets/smart-watch/call.svg',
        accentColor: '#3BFD10',
        icon: 'phone-in',
        purpose:
          'Prioritizes caller identity and instant Answer or Decline decisions when the wrist buzzes.',
        highlights: [
          'White avatar silhouette and blue caller name read immediately',
          'Clear green status text indicates incoming call state',
          'Oversized circular green and red action buttons minimize wrong taps',
        ],
      },
      {
        id: 'contacts-empty',
        title: 'Contacts (Empty State)',
        module: 'Screen 15 · Comms',
        group: 'Comms',
        image: '/assets/smart-watch/contact.svg',
        accentColor: '#338530',
        icon: 'contacts',
        purpose:
          'Communicates when no synced contacts are available using a consistent empty-state layout matching Messages.',
        highlights: [
          'Consistent green header reinforces visual unity across communication apps',
          'Centered address-book glyph keeps the empty state instantly recognizable',
        ],
      },
      {
        id: 'outgoing-call',
        title: 'Outgoing Call',
        module: 'Screen 16 · Calling',
        group: 'Comms',
        image: '/assets/smart-watch/calling.svg',
        accentColor: '#EF4444',
        icon: 'phone-out',
        purpose:
          'Keeps active-call controls accessible on one horizontal row — speaker, end call, and mute — while showing connection status.',
        highlights: [
          'Centered red end-call button clearly separates the destructive action',
          'Muted grey speaker and mic circles preserve visual hierarchy',
        ],
      },
      {
        id: 'dialer',
        title: 'Keypad Dialer',
        module: 'Screen 17 · Calling',
        group: 'Comms',
        image: '/assets/smart-watch/phone.svg',
        accentColor: '#3BFD10',
        icon: 'dialer',
        purpose:
          'Allows direct numeric dialing on a tight watch viewport using a familiar 3×4 circular pad.',
        highlights: [
          'Entered digits stay anchored cleanly at the top right',
          'Bright green call button contrasts directly against the keypad and backspace control',
        ],
      },
      {
        id: 'voice-assistant',
        title: 'Voice Assistant',
        module: 'Screen 18 · Voice',
        group: 'Voice & Status',
        image: '/assets/smart-watch/assistant.svg',
        accentColor: '#3B82F6',
        icon: 'mic',
        purpose:
          'Provides a minimal listening screen pairing a friendly prompt with a focused blue audio waveform.',
        highlights: [
          'Left-aligned prompt keeps the top half open and conversational',
          'Blue vertical waveform communicates active listening without extra chrome',
        ],
      },
      {
        id: 'bluetooth-disconnected',
        title: 'Bluetooth Disconnected',
        module: 'Screen 19 · Connectivity',
        group: 'Voice & Status',
        image: '/assets/smart-watch/disconnect.svg',
        accentColor: '#EF4444',
        icon: 'bluetooth-off',
        purpose:
          'Explains pairing loss visually so the user understands why notifications or phone-dependent features are paused.',
        highlights: [
          'Line-art diagram pairs phone and watch icons via dashed line with a red X',
          'Direct heading states the connection loss in three words',
        ],
      },
    ],
    todoPlaceholders: [],
  },

  {
    id: '04',
    slug: 'online-electronics-store',
    title: 'Online Electronics Store',
    shortTitle: 'Electronics Store UX',
    subtitle: 'High-Conversion E-Commerce Mobile & Web Experience',
    tagline: 'E-Commerce UI/UX',
    category: 'UI/UX Design',
    template: 'design',
    role: 'Product Designer',
    date: '2024',
    tools: ['Figma', 'Wireframing', 'Prototyping', 'Mobile UX', 'Design Systems'],
    summary:
      'A high-conversion storefront designed with behavioral UX principles — precision-crafted product flows, micro-interactions, responsive category filtering, and a streamlined multi-step checkout architecture.',
    archivedParagraph:
      'Designed wireframes, product catalog architectures, and checkout funnel prototypes that remove friction and guide buyers clearly from discovery to purchase.',
    seoTitle: 'Online Electronics Store | Khush Makwana UI/UX Case Study',
    seoDescription:
      'E-commerce UI/UX case study: Mobile-first electronics storefront optimized for rapid product discovery, scannability, and frictionless checkout.',
    image: '/assets/Electronic-Store.png',
    figmaUrl: 'https://www.figma.com',
    hasLivePreview: false,
    metrics: [
      { label: 'Screen Flows', value: '20+ Screens', note: 'Catalog, product detail, cart, checkout, profile & more' },
      { label: 'Checkout Steps', value: '3 Steps', note: 'Reduced friction cart-to-order confirmation funnel' },
      { label: 'Responsive Layout', value: 'Mobile-First', note: 'Optimized touch targets and bottom sheet drawers' },
    ],
    challenge:
      'Electronics consumers demand detailed technical specs, comparative pricing, and verified reviews without getting bogged down in messy specification tables during quick mobile purchasing.',
    solution:
      'Designed a scannable spec-card hierarchy, sticky buy-box on mobile viewports, rapid filter drawer, and a transparent 3-step checkout with instant address validation.',
    screens: [
      {
        title: 'Authentication & Guided Onboarding',
        desc: 'Clean sign-in and sign-up flows with social logins and passwordless authentication.',
        iconName: 'User',
      },
      {
        title: 'Home & Category Discovery',
        desc: 'Scannable product grid with horizontal category pills, promotional banners, and quick-add actions.',
        iconName: 'Layers',
      },
      {
        title: 'Real-Time Search & Faceted Filtering',
        desc: 'Instant search with suggestions, recent searches, and multi-facet filtering (brand, price, specs).',
        iconName: 'Zap',
      },
      {
        title: 'Product Deep Dive & Spec Matrix',
        desc: 'High-res image gallery, key highlights, expandable technical specifications, and verified buyer reviews.',
        iconName: 'Smartphone',
      },
      {
        title: 'Cart & Seamless Checkout',
        desc: 'Streamlined checkout funnel with shipping estimate, coupon code validation, and order tracking.',
        iconName: 'LayoutDashboard',
      },
      {
        title: 'Profile, Wishlist & Many More',
        desc: 'Comprehensive auxiliary flows including user wishlist, order tracking ledger, saved addresses, and profile settings across 15+ mobile screens.',
        iconName: 'Sparkles',
      },
    ],
    designSystemTokens: {
      typography: [
        'Roboto Bold (Headers & Product Titles)',
        'Roboto Medium (Pricing & Navigation Controls)',
        'Roboto Regular (Body & Spec Descriptions)',
      ],
      colors: [
        { name: 'Brand Amber Header', hex: '#FF9800' },
        { name: 'Primary Action Orange', hex: '#ED7C1E' },
        { name: 'Electric Price Blue', hex: '#2196F3' },
        { name: 'Wishlist Navy Blue', hex: '#0D47A1' },
        { name: 'Dark Mode Surface', hex: '#09031B' },
        { name: 'Pure White Surface', hex: '#FFFFFF' },
      ],
      colorsNote:
        'Primary colors used across both light and dark storefront views. Additional supporting shades and neutrals are also used where needed for cards, borders, and status states.',
    },
    keyFindings: [
      'Sticky purchase actions on mobile increased mock checkout completions significantly.',
      'Collapsible spec accordions kept the product page clean while remaining accessible for power users.',
    ],
    proofSectionTitle: 'Key UX Decisions & Mobile Architecture',
    proofSectionSubtitle: '05 · Architectural Strategy',
    uxDecisions: [
      {
        id: '01',
        title: 'Dual-Theme Contrast Architecture',
        tag: 'Visual Ergonomics & Hardware Clarity',
        overview:
          'Consumer electronics (cameras, smartphones, audio gear) are mostly dark hardware. In standard dark mode, dark products blend into dark backgrounds and lose contour clarity.',
        keyPoints: [
          {
            title: 'High-Contrast White Card Framing',
            detail:
              'Product imagery is mounted on clean white cards (#FFFFFF) inside the dark theme (#09031B), keeping dark hardware edges, lenses, and finishes instantly recognizable.',
          },
          {
            title: 'Dedicated Electric Price Accent',
            detail:
              'All pricing is pinned to vibrant sky blue (#2196F3), ensuring clear visual hierarchy and immediate price recognition across both light and dark themes.',
          },
          {
            title: 'Adaptive Interactive Controls',
            detail:
              'Filled royal blue action buttons in light mode seamlessly transition to crisp white outline controls in dark mode to minimize visual fatigue.',
          },
        ],
      },
      {
        id: '02',
        title: 'Mobile Purchase & Action Hierarchy',
        tag: 'Conversion & Ergonomics',
        overview:
          'Engineered for natural one-handed thumb ergonomics, eliminating purchase hesitation while catering simultaneously to immediate buyers and bookmarkers.',
        keyPoints: [
          {
            title: 'Unified Action Row',
            detail:
              'Price tag, wishlist heart button (#0D47A1), and primary Add to Cart CTA (#ED7C1E) are grouped on a single horizontal row for instant evaluation without scrolling.',
          },
          {
            title: 'Dual-Intent Action Placement',
            detail:
              'Placing the wishlist action directly alongside Add to Cart prevents drop-off by giving undecided shoppers a frictionless 1-tap save alternative.',
          },
          {
            title: 'Digestible Product Bullet Highlights',
            detail:
              'Replaced dense technical specification tables with scannable bullet points, communicating key hardware value before the full spec breakdown.',
          },
        ],
      },
    ],
    todoPlaceholders: [
      'TODO: Add direct Figma link for the mobile prototype',
    ],
  },

];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(currentSlug: string): {
  prev: ProjectItem;
  next: ProjectItem;
} {
  const index = PROJECTS.findIndex((p) => p.slug === currentSlug);
  const prevIndex = (index - 1 + PROJECTS.length) % PROJECTS.length;
  const nextIndex = (index + 1) % PROJECTS.length;
  return {
    prev: PROJECTS[prevIndex],
    next: PROJECTS[nextIndex],
  };
}
