"use client";

import { useRef, useState, type ReactNode } from "react";

const NODE_DETAILS = {
  visitors: {
    title: "Internet visitors",
    useCase: "Public users reach the portfolio through the load balancer.",
    configuration: ["Inbound traffic uses HTTP on port 80."],
  },
  igw: {
    title: "Internet gateway",
    useCase: "Connects the VPC's public subnets to the internet.",
    configuration: ["Attached to VPC 10.0.0.0/16."],
  },
  alb: {
    title: "Application Load Balancer",
    useCase: "Accepts public web traffic and routes requests to healthy instances.",
    configuration: [
      "HTTP listener on port 80; spans both Availability Zones.",
      "Target health check uses / and expects HTTP 200.",
    ],
  },
  nat: {
    title: "NAT Gateway",
    useCase: "Lets private instances reach external services for package and source downloads.",
    configuration: [
      "One NAT Gateway with an Elastic IP in public subnet 10.0.1.0/24.",
      "Both private subnets use it for outbound access.",
    ],
  },
  asg: {
    title: "Auto Scaling Group",
    useCase: "Maintains the web tier and adjusts capacity against CPU utilization.",
    configuration: [
      "Minimum 2, desired 2, maximum 4 instances.",
      "Target-tracking policy targets 50% average CPU utilization.",
    ],
  },
  "public-a": {
    title: "Public subnet · ap-south-1a",
    useCase: "Hosts the load balancer interface and the NAT Gateway.",
    configuration: ["CIDR 10.0.1.0/24."],
  },
  "public-b": {
    title: "Public subnet · ap-south-1b",
    useCase: "Provides the second Availability Zone for the load balancer.",
    configuration: ["CIDR 10.0.2.0/24."],
  },
  "private-a": {
    title: "Private subnet · ap-south-1a",
    useCase: "Runs web instances without assigning them public IP addresses.",
    configuration: ["CIDR 10.0.3.0/24; outbound access uses the NAT Gateway."],
  },
  "private-b": {
    title: "Private subnet · ap-south-1b",
    useCase: "Adds a second private web tier across Availability Zones.",
    configuration: ["CIDR 10.0.4.0/24; outbound access uses the NAT Gateway."],
  },
  "ec2-a": {
    title: "EC2 web instance",
    useCase: "Runs Apache and serves the static portfolio from the private web tier.",
    configuration: [
      "Ubuntu instance with no public IP; managed through AWS Systems Manager.",
      "Bootstrap clones the configured GitHub branch and copies its root files to the web directory.",
    ],
  },
  "ec2-b": {
    title: "EC2 web instance",
    useCase: "Provides another web target in the second Availability Zone.",
    configuration: [
      "Launched by the Auto Scaling Group in the private subnet.",
      "Apache serves the static portfolio; administration uses Systems Manager.",
    ],
  },
} as const;

type NodeId = keyof typeof NODE_DETAILS;

type DiagramNodeProps = {
  id: NodeId;
  x: number;
  y: number;
  width: number;
  height: number;
  activeId: NodeId;
  onSelect: (id: NodeId) => void;
  onActivate?: (id: NodeId) => void;
  children: ReactNode;
  className?: string;
};

function DiagramNode({
  id,
  x,
  y,
  width,
  height,
  activeId,
  onSelect,
  onActivate,
  children,
  className = "",
}: DiagramNodeProps) {
  const details = NODE_DETAILS[id];
  const isActive = activeId === id;
  const activate = () => {
    if (onActivate) {
      onActivate(id);
    } else {
      onSelect(id);
    }
  };

  return (
    <g
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      aria-label={`${details.title}. Focus, hover, or activate to inspect.`}
      aria-describedby="aws-architecture-details"
      className={`architecture-node ${isActive ? "is-active" : ""} ${className}`}
      onMouseEnter={() => onSelect(id)}
      onFocus={() => onSelect(id)}
      onClick={activate}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          activate();
        }
      }}
    >
      <title>{details.title}</title>
      <rect
        className="architecture-node-surface"
        x={x}
        y={y}
        width={width}
        height={height}
        rx="10"
      />
      {children}
    </g>
  );
}

function DiagramStyles() {
  return (
    <style>{`
      .architecture-node { cursor: pointer; outline: none; }
      .architecture-node-surface {
        fill: #101827;
        stroke: #536176;
        stroke-width: 1.5;
        transition: stroke .16s ease, fill .16s ease, filter .16s ease;
      }
      .architecture-node:hover .architecture-node-surface,
      .architecture-node:focus .architecture-node-surface,
      .architecture-node.is-active .architecture-node-surface {
        fill: #17243b;
        stroke: #7db7ff;
        stroke-width: 2.5;
        filter: drop-shadow(0 0 5px #3b82f655);
      }
      .architecture-node.subnet-node .architecture-node-surface,
      .architecture-node.asg-node .architecture-node-surface {
        fill: transparent;
        stroke: transparent;
      }
      .architecture-node.subnet-node:hover .architecture-node-surface,
      .architecture-node.subnet-node:focus .architecture-node-surface,
      .architecture-node.subnet-node.is-active .architecture-node-surface,
      .architecture-node.asg-node:hover .architecture-node-surface,
      .architecture-node.asg-node:focus .architecture-node-surface,
      .architecture-node.asg-node.is-active .architecture-node-surface {
        fill: #3b82f61a;
        stroke: #7db7ff;
      }
      .architecture-diagram text {
        transform: scale(.92);
        transform-box: fill-box;
        transform-origin: center;
      }
      @media (prefers-reduced-motion: reduce) {
        .architecture-node-surface { transition: none; }
      }
    `}</style>
  );
}

function DesktopDiagram({
  activeId,
  onSelect,
}: {
  activeId: NodeId;
  onSelect: (id: NodeId) => void;
}) {
  return (
    <svg
      viewBox="0 45 840 475"
      role="group"
      aria-label="Interactive AWS portfolio hosting architecture"
      className="architecture-diagram hidden h-auto w-full md:block"
    >
      <defs>
        <marker
          id="architecture-desktop-arrow-blue"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="4"
          orient="auto"
        >
          <path d="M0,0 L8,4 L0,8 z" fill="#60a5fa" />
        </marker>
        <marker
          id="architecture-desktop-arrow-amber"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="4"
          orient="auto"
        >
          <path d="M0,0 L8,4 L0,8 z" fill="#fbbf24" />
        </marker>
        <DiagramStyles />
      </defs>
      <rect width="840" height="600" fill="#080d18" />
      <g aria-hidden="true" pointerEvents="none">
        <rect
          x="28"
          y="112"
          width="784"
          height="338"
          rx="18"
          fill="#0b1424"
          stroke="#3b82f6"
          strokeDasharray="8 6"
          strokeWidth="1.5"
        />
        <text x="48" y="137" fill="#93c5fd" fontSize="12" fontWeight="700">
          VPC 10.0.0.0/16
        </text>
        <text x="235" y="153" fill="#94a3b8" fontSize="11" textAnchor="middle">
          Availability Zone ap-south-1a
        </text>
        <text x="605" y="153" fill="#94a3b8" fontSize="11" textAnchor="middle">
          Availability Zone ap-south-1b
        </text>
        <rect x="55" y="164" width="360" height="120" rx="14" fill="#0e1a2e" stroke="#334155" />
        <rect x="425" y="164" width="360" height="120" rx="14" fill="#0e1a2e" stroke="#334155" />
        <rect
          x="45"
          y="295"
          width="750"
          height="151"
          rx="16"
          fill="#0b1920"
          stroke="#34d399"
          strokeDasharray="7 5"
          strokeWidth="1.5"
        />
        <rect x="55" y="304" width="360" height="120" rx="14" fill="#111526" stroke="#6b4ca5" />
        <rect x="425" y="304" width="360" height="120" rx="14" fill="#111526" stroke="#6b4ca5" />
        <path d="M420 92 V103" fill="none" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#architecture-desktop-arrow-blue)" />
        <path d="M420 127 V174" fill="none" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#architecture-desktop-arrow-blue)" />
        <path d="M337 218 V246 H235 V325" fill="none" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#architecture-desktop-arrow-blue)" />
        <path d="M514 218 V246 H605 V325" fill="none" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#architecture-desktop-arrow-blue)" />
        <path d="M152 333 V258" fill="none" stroke="#fbbf24" strokeWidth="2" strokeDasharray="6 5" markerEnd="url(#architecture-desktop-arrow-amber)" />
        <path d="M505 369 V238 H188" fill="none" stroke="#fbbf24" strokeWidth="2" strokeDasharray="6 5" markerEnd="url(#architecture-desktop-arrow-amber)" />
        <rect x="620" y="223" width="154" height="29" rx="8" fill="#101c31" stroke="#3b82f6" />
        <text x="697" y="235" fill="#bfdbfe" fontSize="9" textAnchor="middle">Target group</text>
        <text x="697" y="246" fill="#94a3b8" fontSize="8" textAnchor="middle">HTTP / · expects 200</text>
        <path d="M28 470 H812" stroke="#263244" strokeWidth="1" />
        <line x1="48" y1="493" x2="76" y2="493" stroke="#60a5fa" strokeWidth="2" />
        <text x="82" y="497" fill="#94a3b8" fontSize="10">Inbound web traffic</text>
        <line x1="220" y1="493" x2="248" y2="493" stroke="#fbbf24" strokeWidth="2" strokeDasharray="5 4" />
        <text x="254" y="497" fill="#94a3b8" fontSize="10">Private outbound access</text>
      </g>

      <DiagramNode id="visitors" x={320} y={68} width={200} height={25} activeId={activeId} onSelect={onSelect}>
        <text x="420" y="85" fill="#e2e8f0" fontSize="12" fontWeight="600" textAnchor="middle">
          Internet visitors
        </text>
      </DiagramNode>
      <DiagramNode id="igw" x={350} y={103} width={140} height={25} activeId={activeId} onSelect={onSelect}>
        <text x="420" y="120" fill="#bfdbfe" fontSize="11" fontWeight="600" textAnchor="middle">
          Internet gateway
        </text>
      </DiagramNode>
      <DiagramNode id="public-a" x={55} y={164} width={360} height={120} activeId={activeId} onSelect={onSelect} className="subnet-node">
        <text x="65" y="273" fill="#93c5fd" fontSize="10">Public subnet 10.0.1.0/24</text>
      </DiagramNode>
      <DiagramNode id="public-b" x={425} y={164} width={360} height={120} activeId={activeId} onSelect={onSelect} className="subnet-node">
        <text x="440" y="273" fill="#93c5fd" fontSize="10">Public subnet 10.0.2.0/24</text>
      </DiagramNode>
      <DiagramNode id="alb" x={150} y={174} width={550} height={44} activeId={activeId} onSelect={onSelect}>
        <text x="425" y="193" fill="#f8fafc" fontSize="14" fontWeight="700" textAnchor="middle">
          Application Load Balancer
        </text>
        <text x="425" y="208" fill="#bfdbfe" fontSize="10" textAnchor="middle">
          Internet-facing · HTTP 80 · spans both zones
        </text>
      </DiagramNode>
      <DiagramNode id="nat" x={72} y={220} width={116} height={36} activeId={activeId} onSelect={onSelect}>
        <text x="130" y="235" fill="#fde68a" fontSize="11" fontWeight="700" textAnchor="middle">NAT Gateway</text>
        <text x="130" y="248" fill="#fcd34d" fontSize="9" textAnchor="middle">Elastic IP</text>
      </DiagramNode>
      <DiagramNode id="asg" x={45} y={295} width={750} height={151} activeId={activeId} onSelect={onSelect} className="asg-node">
        <text x="60" y="438" fill="#6ee7b7" fontSize="11" fontWeight="700">
          Auto Scaling Group · min 2 · desired 2 · max 4 · CPU target 50%
        </text>
      </DiagramNode>
      <DiagramNode id="private-a" x={55} y={304} width={360} height={120} activeId={activeId} onSelect={onSelect} className="subnet-node">
        <text x="68" y="416" fill="#c4b5fd" fontSize="10">Private subnet 10.0.3.0/24</text>
      </DiagramNode>
      <DiagramNode id="private-b" x={425} y={304} width={360} height={120} activeId={activeId} onSelect={onSelect} className="subnet-node">
        <text x="438" y="416" fill="#c4b5fd" fontSize="10">Private subnet 10.0.4.0/24</text>
      </DiagramNode>
      <DiagramNode id="ec2-a" x={75} y={329} width={320} height={74} activeId={activeId} onSelect={onSelect}>
        <text x="235" y="350" fill="#f8fafc" fontSize="13" fontWeight="700" textAnchor="middle">EC2 web instance</text>
        <text x="235" y="368" fill="#cbd5e1" fontSize="10" textAnchor="middle">Ubuntu · Apache2 · static portfolio</text>
        <text x="235" y="386" fill="#94a3b8" fontSize="9" textAnchor="middle">private · no public IP · SSM managed</text>
      </DiagramNode>
      <DiagramNode id="ec2-b" x={445} y={329} width={320} height={74} activeId={activeId} onSelect={onSelect}>
        <text x="605" y="350" fill="#f8fafc" fontSize="13" fontWeight="700" textAnchor="middle">EC2 web instance</text>
        <text x="605" y="368" fill="#cbd5e1" fontSize="10" textAnchor="middle">Ubuntu · Apache2 · static portfolio</text>
        <text x="605" y="386" fill="#94a3b8" fontSize="9" textAnchor="middle">private · no public IP · SSM managed</text>
      </DiagramNode>
    </svg>
  );
}

function MobileDiagram({
  activeId,
  onSelect,
  onActivate,
}: {
  activeId: NodeId;
  onSelect: (id: NodeId) => void;
  onActivate: (id: NodeId) => void;
}) {
  return (
    <svg
      viewBox="0 0 420 540"
      role="group"
      aria-label="Interactive AWS portfolio hosting architecture"
      className="architecture-diagram block h-auto w-full md:hidden"
    >
      <defs>
        <marker
          id="architecture-mobile-arrow-blue"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="4"
          orient="auto"
        >
          <path d="M0,0 L8,4 L0,8 z" fill="#60a5fa" />
        </marker>
        <marker
          id="architecture-mobile-arrow-amber"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="4"
          orient="auto"
        >
          <path d="M0,0 L8,4 L0,8 z" fill="#fbbf24" />
        </marker>
        <DiagramStyles />
      </defs>
      <rect width="420" height="540" fill="#080d18" />
      <g aria-hidden="true" pointerEvents="none">
        <rect x="18" y="95" width="384" height="370" rx="18" fill="#0b1424" stroke="#3b82f6" strokeDasharray="8 6" strokeWidth="1.5" />
        <text x="34" y="115" fill="#93c5fd" fontSize="11" fontWeight="700">VPC 10.0.0.0/16</text>
        <text x="115" y="131" fill="#94a3b8" fontSize="9" textAnchor="middle">ap-south-1a</text>
        <text x="305" y="131" fill="#94a3b8" fontSize="9" textAnchor="middle">ap-south-1b</text>
        <rect x="30" y="138" width="170" height="120" rx="12" fill="#0e1a2e" stroke="#334155" />
        <rect x="220" y="138" width="170" height="120" rx="12" fill="#0e1a2e" stroke="#334155" />
        <rect x="24" y="292" width="372" height="168" rx="14" fill="#0b1920" stroke="#34d399" strokeDasharray="7 5" strokeWidth="1.5" />
        <rect x="30" y="300" width="170" height="120" rx="12" fill="#111526" stroke="#6b4ca5" />
        <rect x="220" y="300" width="170" height="120" rx="12" fill="#111526" stroke="#6b4ca5" />
        <path d="M210 46 V60" fill="none" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#architecture-mobile-arrow-blue)" />
        <path d="M210 84 V146" fill="none" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#architecture-mobile-arrow-blue)" />
        <path d="M185 190 V292 H115 V307" fill="none" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#architecture-mobile-arrow-blue)" />
        <path d="M350 190 H385 V300 H305 V307" fill="none" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#architecture-mobile-arrow-blue)" />
        <path d="M115 315 V256" fill="none" stroke="#fbbf24" strokeWidth="2" strokeDasharray="6 5" markerEnd="url(#architecture-mobile-arrow-amber)" />
        <rect x="230" y="222" width="145" height="34" rx="8" fill="#101c31" stroke="#3b82f6" />
        <text x="302" y="236" fill="#bfdbfe" fontSize="9" textAnchor="middle">Target group</text>
        <text x="302" y="248" fill="#94a3b8" fontSize="8" textAnchor="middle">HTTP / · expects 200</text>
        <path d="M24 493 H396" stroke="#263244" strokeWidth="1" />
        <line x1="34" y1="517" x2="60" y2="517" stroke="#60a5fa" strokeWidth="2" />
        <text x="66" y="520" fill="#94a3b8" fontSize="9">Inbound</text>
        <line x1="148" y1="517" x2="174" y2="517" stroke="#fbbf24" strokeWidth="2" strokeDasharray="5 4" />
        <text x="180" y="520" fill="#94a3b8" fontSize="9">Private outbound</text>
      </g>

      <DiagramNode id="visitors" x={120} y={20} width={180} height={26} activeId={activeId} onSelect={onSelect} onActivate={onActivate}>
        <text x="210" y="38" fill="#e2e8f0" fontSize="12" fontWeight="600" textAnchor="middle">Internet visitors</text>
      </DiagramNode>
      <DiagramNode id="igw" x={140} y={60} width={140} height={24} activeId={activeId} onSelect={onSelect} onActivate={onActivate}>
        <text x="210" y="77" fill="#bfdbfe" fontSize="11" fontWeight="600" textAnchor="middle">Internet gateway</text>
      </DiagramNode>
      <DiagramNode id="public-a" x={30} y={138} width={170} height={120} activeId={activeId} onSelect={onSelect} onActivate={onActivate} className="subnet-node">
        <text x="36" y="278" fill="#93c5fd" fontSize="8.5">10.0.1.0/24</text>
      </DiagramNode>
      <DiagramNode id="public-b" x={220} y={138} width={170} height={120} activeId={activeId} onSelect={onSelect} onActivate={onActivate} className="subnet-node">
        <text x="226" y="278" fill="#93c5fd" fontSize="8.5">10.0.2.0/24</text>
      </DiagramNode>
      <DiagramNode id="alb" x={65} y={150} width={290} height={40} activeId={activeId} onSelect={onSelect} onActivate={onActivate}>
        <text x="210" y="166" fill="#f8fafc" fontSize="12" fontWeight="700" textAnchor="middle">Application Load Balancer</text>
        <text x="210" y="182" fill="#bfdbfe" fontSize="9" textAnchor="middle">Internet-facing · HTTP 80</text>
      </DiagramNode>
      <DiagramNode id="nat" x={40} y={222} width={145} height={34} activeId={activeId} onSelect={onSelect} onActivate={onActivate}>
        <text x="112" y="237" fill="#fde68a" fontSize="10" fontWeight="700" textAnchor="middle">NAT Gateway</text>
        <text x="112" y="250" fill="#fcd34d" fontSize="8.5" textAnchor="middle">Elastic IP</text>
      </DiagramNode>
      <DiagramNode id="asg" x={24} y={292} width={372} height={168} activeId={activeId} onSelect={onSelect} onActivate={onActivate} className="asg-node">
        <text x="34" y="457" fill="#6ee7b7" fontSize="9" fontWeight="700">Auto Scaling Group · 2–4 instances · CPU target 50%</text>
      </DiagramNode>
      <DiagramNode id="private-a" x={30} y={300} width={170} height={120} activeId={activeId} onSelect={onSelect} onActivate={onActivate} className="subnet-node">
        <text x="36" y="410" fill="#c4b5fd" fontSize="8.5">10.0.3.0/24</text>
      </DiagramNode>
      <DiagramNode id="private-b" x={220} y={300} width={170} height={120} activeId={activeId} onSelect={onSelect} onActivate={onActivate} className="subnet-node">
        <text x="226" y="410" fill="#c4b5fd" fontSize="8.5">10.0.4.0/24</text>
      </DiagramNode>
      <DiagramNode id="ec2-a" x={42} y={315} width={146} height={65} activeId={activeId} onSelect={onSelect} onActivate={onActivate}>
        <text x="115" y="334" fill="#f8fafc" fontSize="10.5" fontWeight="700" textAnchor="middle">EC2 instance</text>
        <text x="115" y="350" fill="#cbd5e1" fontSize="8.5" textAnchor="middle">Ubuntu · Apache2</text>
        <text x="115" y="366" fill="#94a3b8" fontSize="8" textAnchor="middle">private · no public IP</text>
      </DiagramNode>
      <DiagramNode id="ec2-b" x={232} y={315} width={146} height={65} activeId={activeId} onSelect={onSelect} onActivate={onActivate}>
        <text x="305" y="334" fill="#f8fafc" fontSize="10.5" fontWeight="700" textAnchor="middle">EC2 instance</text>
        <text x="305" y="350" fill="#cbd5e1" fontSize="8.5" textAnchor="middle">Ubuntu · Apache2</text>
        <text x="305" y="366" fill="#94a3b8" fontSize="8" textAnchor="middle">private · no public IP</text>
      </DiagramNode>
    </svg>
  );
}

export function AwsWebHostingArchitecture() {
  const [activeId, setActiveId] = useState<NodeId>("alb");
  const detailsRef = useRef<HTMLDivElement>(null);
  const activeDetails = NODE_DETAILS[activeId];
  const activateMobileNode = (id: NodeId) => {
    setActiveId(id);
    detailsRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <div className="space-y-3">
      <p className="flex items-center gap-2 text-[11px] leading-relaxed text-slate-400">
        <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
        <span>
          <strong className="font-semibold text-slate-200">Explore the diagram:</strong>{" "}
          hover or focus a resource to inspect it; tap on touch screens.
        </span>
      </p>

      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#080d18]">
        <DesktopDiagram activeId={activeId} onSelect={setActiveId} />
        <MobileDiagram activeId={activeId} onSelect={setActiveId} onActivate={activateMobileNode} />
      </div>

      <div
        ref={detailsRef}
        id="aws-architecture-details"
        role="region"
        aria-label="Selected resource details"
        aria-live="polite"
        className="rounded-xl border border-white/10 bg-[#0b1220] p-4"
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-emerald-300">
            Resource details
          </span>
          <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-1 font-mono text-[8px] uppercase tracking-wider text-emerald-200">
            Interactive
          </span>
        </div>
        <h3 className="text-[13px] font-semibold text-slate-100">{activeDetails.title}</h3>
        <p className="mt-2 text-[11px] leading-relaxed text-slate-300">{activeDetails.useCase}</p>
        <div className="mt-3 border-t border-white/10 pt-3">
          <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-slate-500">
            Configuration
          </p>
          <ul className="mt-2 space-y-1.5">
            {activeDetails.configuration.map((item) => (
              <li key={item} className="flex gap-2 text-[10px] leading-relaxed text-slate-400">
                <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-blue-400" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
