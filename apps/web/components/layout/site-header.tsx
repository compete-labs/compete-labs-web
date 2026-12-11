"use client"
import Link from "next/link"
import { useState, useEffect } from "react"
import { Button } from "@workspace/ui/components/button"
import { routes } from "@/lib/routes"
import { useSiteActions } from "./site-actions"
import { AccountMenu } from "./account-menu"
export function Brand() {
  return (
    <Link
      href={routes.home}
      aria-label="Compete Labs home"
      className="inline-flex items-center gap-2 font-heading text-lg font-extrabold tracking-tight"
    >
      <span className="text-[26px] leading-none tracking-tight text-[#2055DE]">
        Compete Labs
      </span>
    </Link>
  )
}
export function SiteHeader() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])

  const {
    openWallet,
    connected,
    isWrongNetwork,
    switchNetwork,
    isSigningNonce,
    isGeneratingNonce,
    isVerifyingSignature,
  } = useSiteActions()

  const isConnected = mounted && connected
  const isWrong = mounted && isWrongNetwork
  const isPendingAuth = mounted && Boolean(isSigningNonce || isGeneratingNonce || isVerifyingSignature)

  return (
    <header className="sticky top-0 z-50 border-b border-border/30 bg-white/95 backdrop-blur-md transition-all">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-5 md:px-10">
        <Brand />
        <nav
          aria-label="Main navigation"
          className="flex items-center gap-3 sm:gap-5"
        >
          {isWrong ? (
            <Button
              variant="destructive"
              className="h-9 px-3 text-xs sm:text-sm"
              onClick={switchNetwork}
            >
              Switch to BotChain Testnet
            </Button>
          ) : isConnected ? (
            <AccountMenu />
          ) : (
            <Button
              variant="default"
              className="h-9 px-3 text-xs sm:text-sm"
              onClick={openWallet}
              disabled={isPendingAuth}
            >
              {isPendingAuth ? "Signing..." : "Connect Wallet"}
            </Button>
          )}
        </nav>
      </div>
    </header>
  )
}
