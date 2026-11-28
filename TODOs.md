[ ] Deploy Paymaster onto OP Goerli
[ ] Deploy ReceiverAccountFactory onto OP Goerli
[ ] Test a tx from OP to Eth goerli
[ ]
[ ]
[ ] Change Axelar to Succinct
[ ]
[ ]


Rundown:
## Setup:
1. Deploy source account and (optionally) fund it
# 2. Deploy Remote account -- actually no, include the initCode in the first tx
3. Deploy paymaster
4. Make deposit on entrypoint for paymaster

## Repeatable:
5. Create userOp to buy NFT on remote chain for 0.1 eth -- also includes contract's init code
6. Send to paymaster (offchain) that can then verify the tx via source account balance
    This calls via axelar into source chain deposits
7. Userop executes on remotechain using paymaster's balance. Remote account gets NFT, paymaster's balance decreases
8. Paymaster can execute tx to pull balance from source account.

Balances requirements:
* Source account must have >0.1 ETH for gas (L2 + L1) + value
* Paymaster must have >0.1 ETH for gas (L2 + L1) + value 
* Receiver account in theory should have 0

Deployments:
https://goerli.etherscan.io/tx/0x90f38e8a5f19b59a7404ccc3c2e870db199e0d8671e7ac0f5df0431f66154f2e
https://goerli-optimism.etherscan.io/address/0x3fcbdc218940afbf6011a55ba1c769024e507f17#readContract
