// Helper: Calculate step-by-step log
const generateLog = (sequence) => {
  let log = [];
  let total = 0;
  for (let i = 0; i < sequence.length - 1; i++) {
    const diff = Math.abs(sequence[i] - sequence[i + 1]);
    total += diff;
    log.push(`Move from ${sequence[i]} to ${sequence[i+1]} (Seek: ${diff})`);
  }
  return log;
};

// Helper: Standard seek calculation
const calculateSeekTime = (sequence) => {
  let seekTime = 0;
  for (let i = 0; i < sequence.length - 1; i++) {
    seekTime += Math.abs(sequence[i] - sequence[i + 1]);
  }
  return seekTime;
};

// 1. FCFS
export const generateFCFS = (head, queue) => {
  const sequence = [head, ...queue];
  const seekTime = calculateSeekTime(sequence);
  const log = generateLog(sequence);
  return { sequence, seekTime, log, average: seekTime / queue.length };
};

// 2. SSTF
export const generateSSTF = (head, queue) => {
  let currentHead = head;
  let pending = [...queue];
  const sequence = [head];

  while (pending.length > 0) {
    let closestIndex = -1;
    let minDistance = Infinity;

    for (let i = 0; i < pending.length; i++) {
      const distance = Math.abs(pending[i] - currentHead);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = i;
      }
    }
    currentHead = pending[closestIndex];
    sequence.push(currentHead);
    pending.splice(closestIndex, 1);
  }

  const seekTime = calculateSeekTime(sequence);
  const log = generateLog(sequence);
  return { sequence, seekTime, log, average: seekTime / queue.length };
};

// 3. SCAN
export const generateSCAN = (head, queue, direction) => {
  let sequence = [head];
  let left = queue.filter(r => r < head).sort((a, b) => b - a);
  let right = queue.filter(r => r > head).sort((a, b) => a - b);

  if (direction === 'left') {
    sequence = sequence.concat(left);
    sequence.push(0);
    sequence = sequence.concat(right);
  } else {
    sequence = sequence.concat(right);
    sequence.push(199);
    sequence = sequence.concat(left);
  }
  
  const seekTime = calculateSeekTime(sequence);
  const log = generateLog(sequence);
  return { sequence, seekTime, log, average: seekTime / queue.length };
};

// 4. C-SCAN
export const generateCSCAN = (head, queue, direction) => {
  let sequence = [head];
  let left = queue.filter(r => r < head).sort((a, b) => a - b);
  let right = queue.filter(r => r > head).sort((a, b) => a - b);

  if (direction === 'left') {
    sequence = sequence.concat(left.reverse());
    sequence.push(0);
    sequence.push(199);
    sequence = sequence.concat(right.reverse());
  } else {
    sequence = sequence.concat(right);
    sequence.push(199);
    sequence.push(0);
    sequence = sequence.concat(left);
  }

  const seekTime = calculateSeekTime(sequence);
  const log = generateLog(sequence);
  return { sequence, seekTime, log, average: seekTime / queue.length };
};

// 5. LOOK
export const generateLOOK = (head, queue, direction) => {
  let sequence = [head];
  let left = queue.filter(r => r < head).sort((a, b) => b - a);
  let right = queue.filter(r => r > head).sort((a, b) => a - b);

  if (direction === 'left') {
    sequence = sequence.concat(left);
    sequence = sequence.concat(right);
  } else {
    sequence = sequence.concat(right);
    sequence = sequence.concat(left);
  }

  const seekTime = calculateSeekTime(sequence);
  const log = generateLog(sequence);
  return { sequence, seekTime, log, average: seekTime / queue.length };
};

// 6. C-LOOK
export const generateCLOOK = (head, queue, direction) => {
  let sequence = [head];
  let left = queue.filter(r => r < head).sort((a, b) => a - b);
  let right = queue.filter(r => r > head).sort((a, b) => a - b);

  if (direction === 'left') {
    sequence = sequence.concat(left.reverse());
    sequence = sequence.concat(right.reverse());
  } else {
    sequence = sequence.concat(right);
    sequence = sequence.concat(left);
  }

  const seekTime = calculateSeekTime(sequence);
  const log = generateLog(sequence);
  return { sequence, seekTime, log, average: seekTime / queue.length };
};