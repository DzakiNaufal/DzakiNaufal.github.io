import React, { useState, useRef, useEffect } from 'react';

// Hill Cipher 2x2 Engine
const K = [
  [7, 8],
  [11, 11],
];
const K_INV = [
  [25, 22],
  [1, 23],
];

function textToNums(text) {
  return text.split('').map((c) => c.charCodeAt(0) - 65);
}

function numsToText(nums) {
  return nums.map((n) => String.fromCharCode((((n % 26) + 26) % 26) + 65)).join('');
}

function encryptHill(plaintext) {
  const nums = textToNums(plaintext);
  const cipherNums = [];
  const blocks = [];

  for (let i = 0; i < nums.length; i += 2) {
    const p1 = nums[i];
    const p2 = nums[i + 1];
    const c1 = (((K[0][0] * p1 + K[0][1] * p2) % 26) + 26) % 26;
    const c2 = (((K[1][0] * p1 + K[1][1] * p2) % 26) + 26) % 26;
    cipherNums.push(c1, c2);
    blocks.push(`[${plaintext[i]}${plaintext[i + 1]}]`);
  }

  const cipherText = numsToText(cipherNums);

  // Decryption verification
  const decNums = [];
  for (let i = 0; i < cipherNums.length; i += 2) {
    const c1 = cipherNums[i];
    const c2 = cipherNums[i + 1];
    const d1 = (((K_INV[0][0] * c1 + K_INV[0][1] * c2) % 26) + 26) % 26;
    const d2 = (((K_INV[1][0] * c1 + K_INV[1][1] * c2) % 26) + 26) % 26;
    decNums.push(d1, d2);
  }
  const decryptedText = numsToText(decNums);

  return {
    blocks: blocks.join(' '),
    cipherText,
    decryptedText,
  };
}

const labels = {
  id: {
    input: 'Ketik kata', reset: 'Atur ulang terminal', run: 'Jalankan',
    plain: 'Pesan', blocks: 'Blok', cipher: 'Teks sandi', decoded: 'Dekripsi',
    singular: 'Uji singular', error: 'Matriks singular. Invers tidak tersedia.',
    padding: 'Tambahkan X', invalid: 'Gunakan huruf A sampai Z.',
  },
  en: {
    input: 'Enter a word', reset: 'Reset terminal', run: 'Run',
    plain: 'Plaintext', blocks: 'Blocks', cipher: 'Ciphertext', decoded: 'Decoded',
    singular: 'Singular', error: 'Singular matrix. No inverse available.',
    padding: 'Padding X', invalid: 'Use letters A to Z.',
  },
};

function messageEntry(word) {
  const padded = word.length % 2 ? word + 'X' : word;
  return { word, ...encryptHill(padded) };
}

export default function InteractiveTerminal({ lang }) {
  const t = labels[lang];
  const [logs, setLogs] = useState(() => [messageEntry('TEKNIK')]);
  const [customText, setCustomText] = useState('');
  const [invalid, setInvalid] = useState(false);
  const terminalBodyRef = useRef(null);

  useEffect(() => {
    const body = terminalBodyRef.current;
    body.scrollTop = body.scrollHeight;
  }, [logs, lang]);

  function append(entry) {
    setInvalid(false);
    setLogs(previous => [...previous.slice(-2), entry]);
  }

  function handleCustomSubmit(event) {
    event.preventDefault();
    const word = customText.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 14);
    if (!word) {
      setInvalid(true);
      return;
    }
    append(messageEntry(word));
    setCustomText('');
  }

  function reset() {
    setLogs([messageEntry('TEKNIK')]);
    setCustomText('');
    setInvalid(false);
  }

  return (
    <div className="terminal">
      <div className="terminal-bar">
        <span className="terminal-dots" aria-hidden="true" />
        kriptografi.py
        <button onClick={reset} title={t.reset} aria-label={t.reset}>↺</button>
      </div>
      <div className="presets">
        <button onClick={() => append(messageEntry('TEKNIK'))}>TEKNIK</button>
        <button onClick={() => append(messageEntry('RAHASIA'))}>{t.padding}</button>
        <button onClick={() => append({ singular: true })}>{t.singular}</button>
      </div>
      <div className="terminal-log" ref={terminalBodyRef} role="log" tabIndex={0} aria-label="Hill Cipher">
        {logs.map((entry, index) => entry.singular ? (
          <div className="entry" key={index}>
            <p>$ python3 kriptografi.py --key-check</p>
            <p>[[2, 4], [1, 2]] · det = 0</p>
            <p className="error">{t.error}</p>
          </div>
        ) : (
          <div className="entry" key={index}>
            <p>$ python3 kriptografi.py -t "{entry.word}"</p>
            <p>› {t.plain} · {entry.word}</p>
            <p>› {t.blocks} · {entry.blocks}</p>
            <p>› {t.cipher} · {entry.cipherText}</p>
            <p className="success">✓ {t.decoded} · {entry.decryptedText}</p>
          </div>
        ))}
      </div>
      <form onSubmit={handleCustomSubmit}>
        <span aria-hidden="true">$</span>
        <input value={customText} onChange={event => {
          setCustomText(event.target.value);
          setInvalid(false);
        }} maxLength={14} placeholder={t.input} aria-label={t.input} aria-invalid={invalid} />
        <button type="submit" aria-label={t.run} title={t.run}>↵</button>
      </form>
      {invalid && <p className="error" role="alert">{t.invalid}</p>}
    </div>
  );
}
