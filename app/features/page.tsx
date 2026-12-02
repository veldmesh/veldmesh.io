// Copyright (c) 2026 Ironfeast Media, LLC. All rights reserved.
import type { Metadata } from "next"
import type { ReactNode } from "react"
import { Lock, Wifi, RouteOff, Server } from "lucide-react"
import { WaitlistForm } from "@/components/waitlist-form"
import { checkWaitlistConfig } from "@/lib/waitlist-config"

// The waitlist on/off state is read from env vars at request time, so this
// page must be rendered per-request, not statically prerendered at build time.
export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Features — Veld",
}

const sections: { icon: typeof Lock; title: string; body: ReactNode[]; detail: string }[] = [
  {
    icon: Lock,
    title: "Noise IK encryption",
    body: [
      "Ed25519 identity keys establish trust on first contact. X25519 ephemeral keys negotiate each session for forward secrecy. ChaCha20-Poly1305 encrypts every packet on the data plane.",
      "The coordination server holds public keys, VPN addresses, device names, advertised subnet routes, and last-seen times on disk, keeps public endpoints (ip:port) in memory, relays end-to-end-encrypted NAT signals it cannot read, and sees client IP addresses when devices connect. It never sees data-plane traffic.",
      "The coordination server distributes public keys; peers pin a key the first time they see it (trust on first use), so the server can't swap a key afterwards without the peer noticing.",
    ],
    detail: "Protocol: Noise_IK_25519_ChaChaPoly_SHA256",
  },
  {
    icon: Wifi,
    title: "NAT traversal",
    body: [
      "UDP hole-punching succeeds for roughly 85% of real-world NAT configurations, covering symmetric NAT, full-cone NAT, and port-restricted NAT.",
      <>
        For the ~15% where direct connection fails (symmetric NAT behind symmetric NAT),
        peers fall back to the relay — never through the coordination server. The relay
        forwards encrypted traffic and sees connection metadata (IPs, timing, volume),
        never content. The relay server source is available under BSL 1.1 (cmd/veld-relay).
      </>,
    ],
    detail:
      "The coordination server never relays data-plane traffic. The relay (cmd/veld-relay, source-available under BSL 1.1) runs separately from the coordination server.",
  },
  {
    icon: RouteOff,
    title: "Subnet routing",
    body: [
      "Advertise a LAN prefix from a single gateway machine. All peers on the network gain access to that subnet automatically — no configuration changes on the LAN devices.",
      "Perfect for the IoT gateway pattern: install Veld on a Raspberry Pi, advertise 192.168.1.0/24, and reach every device on that segment from anywhere.",
    ],
    detail: "Available on Teams and above.",
  },
  {
    icon: Server,
    title: "Self-hosting",
    body: [
      "The CE coordination server is released under BSL (Business Source License), which converts to Apache 2.0 four years after each release. Run it anywhere — bare metal, VPS, or Kubernetes.",
      "Single static binary that stores state in bbolt — a single embedded database file on disk. OpenWrt packages built for MIPS and ARMv6. The daemon is MIT licensed — fork it, audit it, embed it.",
    ],
    detail: "State: one bbolt file on disk",
  },
]

export default function FeaturesPage() {
  const { enabled } = checkWaitlistConfig()

  return (
    <div className="bg-white py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900">Built for engineers who care about the details</h1>
          <p className="mt-4 text-lg text-slate-600">
            Auditable crypto, open-source daemon, no forced relay.
          </p>
        </div>

        <div className="space-y-16">
          {sections.map(({ icon: Icon, title, body, detail }) => (
            <div key={title} className="flex flex-col sm:flex-row gap-8">
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50">
                  <Icon className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
                {body.map((p, i) => (
                  <p key={i} className="mt-3 text-slate-600 leading-relaxed">
                    {p}
                  </p>
                ))}
                <p className="mt-4 inline-block rounded-md bg-slate-100 px-3 py-1 font-mono text-xs text-slate-700">
                  {detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <section className="mt-16 rounded-2xl border border-slate-100 bg-slate-50 px-6 py-12 text-center sm:px-10">
          <h2 className="text-2xl font-bold text-slate-900">Join the waitlist</h2>
          <p className="mx-auto mt-2 max-w-md text-slate-600">
            Get early access to Veldmesh. We&rsquo;ll notify you when it&rsquo;s ready.
          </p>
          <div className="mx-auto mt-8 max-w-md">
            <WaitlistForm pageSource="features" disabled={!enabled} />
          </div>
        </section>
      </div>
    </div>
  )
}
