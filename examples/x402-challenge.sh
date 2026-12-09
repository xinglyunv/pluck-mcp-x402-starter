#!/usr/bin/env bash
# x402-challenge.sh — capture the HTTP 402 payment challenge from a Pluck
# paid x402 endpoint. No payment is attempted here.
#
# What happens:
#   - Unpaid request  -> HTTP 402 Payment Required, with a `Payment-Required`
#                        header carrying the x402 v2 challenge (price, asset,
#                        payTo address, network). The body is the same JSON.
#   - Paid request    -> HTTP 200 with the requested data (needs a Base USDC
#                        payment via an x402 client; NOT done by this script).
#
# shopify-extract costs $0.005 in Base USDC per call (see the `amount: "5000"`
# field in the challenge — USDC has 6 decimals).

set -euo pipefail

curl -i "https://plucklive.com/api/x402/shopify-extract?url=https%3A%2F%2Fplucklive.com%2Ffor%2Fskincare"
