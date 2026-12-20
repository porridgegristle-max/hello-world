# hello-world

Practicing GitHub flow

## Nimble agent run

This repo can start the Nimble agent `wsa_770c6b7bb1594acea39fea8abd18bfb8` and wait for its research result.

1. Install the client:

```bash
python3 -m pip install -r requirements.txt
```

2. Set your Nimble API key in the environment. Do not commit the key.

```bash
export NIMBLE_API_KEY="your-api-key"
```

3. Run the default research prompt:

```bash
python3 run_nimble_agent.py
```

Override the prompt when needed:

```bash
python3 run_nimble_agent.py --input "Useful research on LMNA c.356+1G>C gene"
```

Creating a run only queues the work. The script polls until the run finishes, then prints the answer, confidence, and citation URLs. Use `--no-wait` to create the run and print it without polling.
