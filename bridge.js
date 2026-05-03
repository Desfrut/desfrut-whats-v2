import makeWASocket from '@whiskeysockets/baileys'
import fetch from 'node-fetch'

const sock = makeWASocket()

sock.ev.on('messages.upsert', async ({ messages }) => {
    const msg = messages[0]

    if (!msg.message) return

    const texto = msg.message.conversation

    const resposta = await fetch("https://SEU-LINK-RENDER/perguntar", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ pergunta: texto })
    })

    const data = await resposta.json()

    await sock.sendMessage(msg.key.remoteJid, { text: data.resposta })
})
