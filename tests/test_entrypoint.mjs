import { ethers } from 'ethers';
import entrypointAbi from '../contracts/out/EntryPoint.sol/EntryPoint.json' assert { type: 'json' };
import receiverAccountFactoryAbi from '../contracts/out/ReceiverAccountFactory.sol/ReceiverAccountFactory.json' assert {type: 'json'};
import receiverAccountAbi from '../contracts/out/ReceiverAccount.sol/ReceiverAccount.json' assert { type: 'json' };

async function main() {
    // Connect to the local node
    const provider = new ethers.JsonRpcProvider('http://127.0.0.1:8545');

    // Set up key signer using a private key
    const privateKey = '59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d';
    const signer = new ethers.Wallet(privateKey, provider);

    const entrypoint = new ethers.Contract("0xDF0CDa100E71C1295476B80f4bEa713D89C32691", entrypointAbi.abi, provider);
    // // Deploy contracts (add deployment logic here)
    const contractFactory = new ethers.ContractFactory(receiverAccountFactoryAbi.abi, receiverAccountFactoryAbi.bytecode, signer);
    // Deploy the contract factory
    const factoryContract = await contractFactory.deploy("0xDF0CDa100E71C1295476B80f4bEa713D89C32691");

    // Wait for the deployment transaction to be confirmed
    await factoryContract.deployed();

    console.log('Factory Contract deployed at:', factoryContract.address);
    const receiverAccountContract = await factoryContract.createAccount(signer.address, 8);

    // Connect to existing contracts (add connection logic here)
    console.log("ReceiverAcocuntaddress", receiverAccountContract);
    // const receiverAccount = new ethers.Contract("0x09cf90e1efeaf8e1ccdbb20290b991578627f8a3", receiverAccountAbi.abi, provider);

    console.log("signer ADDRESS", signer.address);
    const balance = await entrypoint.connect(signer).balanceOf(receiverAccountContract.address);
    console.log("receiver balance", balance);

    const wrapperUserOperation = {
        sender: "0x09Cf90e1EfEAf8E1cCDBb20290b991578627F8A3",
        nonce: BigInt(0n),
        initCode: "0x",
        callData: "0x",
        // callData: userOperation.callData as `0x${string}`,
        callGasLimit: BigInt(3n),
        verificationGasLimit: BigInt(500000n),
        preVerificationGas: BigInt(30000n),
        maxFeePerGas: BigInt(100000000000n),
        maxPriorityFeePerGas: BigInt(2n),
        paymasterAndData: "0x",
        signature: "0x"
        // signature: "0x0f3cfe867d970567fe82212f77a0fa9e3242d7702b68e55bd6332f42a8dfb21920f3b31a949a6c11dce49684d88a20cdc31445dcc398e6ba5ee1dd76182c6c7f1b",
    }

    try {
        const transaction = await entrypoint.connect(signer).simulateValidation(wrapperUserOperation);
        console.log("Transaction", transaction);
        // await transaction.wait();

        // Transaction succeeded
        console.log('Transaction succeeded');
    } catch (error) {
        if (error.code === 'CALL_EXCEPTION' && error.error?.data) {
            // const revertReason = ethers.utils.toUtf8String(error.error.data.substr(4));
            const revertData = info.error.data;
            const revertReason = ethers.utils.toUtf8String(revertData);
            console.log('Revert data:', revertData);
            console.log('Revert reason:', revertReason);
        } else {
            console.error('Error:', error);
            const revertData = error.info.error.data;
            console.log("revert data", revertData);
            const revertReason = ethers.hexlify(revertData);
            console.log('Revert data:', revertData);
            console.log('Revert reason:', revertReason);
        }
    }
}

main().catch(error => {
    console.error('Error:', error);
});
