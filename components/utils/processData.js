export const generateTimestamps = (data, dataType) => {
  const currentTime = new Date();
  const timestamps = [];

  // Loop through the data and associate each entry with a timestamp
  for (let i = 0; i < data.length; i++) {
    const timestamp = new Date(
      currentTime.getTime() - 5 * (data.length - 1 - i) * 60000,
    ); // Subtract 5 minutes for each step
    timestamps.push({
      timestamp: timestamp.toISOString(),
      [dataType]: data[i],
    });
  }

  return timestamps;
};

export const processData = (cpuData, memoryData, diskData, networkData) => {
  const cpuTimestamps = generateTimestamps(cpuData, "cpu");
  const memoryTimestamps = generateTimestamps(memoryData, "memory");
  const diskTimestamps = generateTimestamps(diskData, "disk");
//   const networkTimeStamps = generateTimestamps(networkData, "network");


  return {
    cpu: cpuTimestamps,
    memory: memoryTimestamps,
    disk: diskTimestamps,
    // network: networkTimeStamps,
  };
};
