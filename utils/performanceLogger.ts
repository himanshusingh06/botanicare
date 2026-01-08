export const logPerformance = ({
  operation,
  startTime,
  endTime,
  userInput,
  modelOutput,
  error = null,
  additionalMeta = {},
}: {
  operation: string;
  startTime: number;
  endTime: number;
  userInput?: string;
  modelOutput?: string;
  error?: string | null;
  additionalMeta?: Record<string, any>;
}) => {
  const duration = endTime - startTime;

  const logEntry = {
    timestamp: new Date().toISOString(),
    operation,
    duration,
    userInput,
    modelOutput,
    error,
    ...additionalMeta,
  };

  console.log('📊 Performance Log:', JSON.stringify(logEntry, null, 2));
};
