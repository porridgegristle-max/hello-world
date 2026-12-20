"""Run a Nimble web-search agent and print the finished result.

The API key is read from NIMBLE_API_KEY. Do not put the key in source.
"""

from __future__ import annotations

import argparse
import os
import sys
import time

from nimble_python import Nimble

DEFAULT_AGENT_ID = "wsa_770c6b7bb1594acea39fea8abd18bfb8"
DEFAULT_INPUT = "Useful research on LMNA c.356+1G>C gene"
DEFAULT_BASE_URL = "https://sdk.nimbleway.com"
POLL_SECONDS = 10


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Run a Nimble agent and print its result.")
    parser.add_argument("--agent-id", default=DEFAULT_AGENT_ID)
    parser.add_argument("--input", default=DEFAULT_INPUT)
    parser.add_argument(
        "--no-wait",
        action="store_true",
        help="Create the run and print it, without polling for the result.",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    api_key = os.environ.get("NIMBLE_API_KEY")
    if not api_key:
        print("Set NIMBLE_API_KEY before running.", file=sys.stderr)
        return 1

    nimble = Nimble(api_key=api_key, base_url=DEFAULT_BASE_URL)
    run = nimble.agents.runs.create(
        args.agent_id,
        input=args.input,
        enable_events=False,
    )
    print(f"run {run.id} status={run.status}")

    if args.no_wait:
        print(run)
        return 0

    agent_id = run.web_search_agent_id or args.agent_id
    while run.is_active:
        time.sleep(POLL_SECONDS)
        run = nimble.agents.runs.get(run.id, agent_id=agent_id)
        print(f"run {run.id} status={run.status}")

    if run.status != "completed":
        print(f"Run ended with status {run.status}.", file=sys.stderr)
        if run.error:
            print(run.error, file=sys.stderr)
        return 1

    result = nimble.agents.runs.result(run.id, agent_id=agent_id)
    print(result.output.content)
    trust = getattr(result.output, "trust", None)
    if trust is not None:
        print(f"confidence: {trust.confidence}")
        for claim in trust.claims or []:
            citations = getattr(claim, "citations", None) or []
            if citations:
                print(citations[0].url)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
