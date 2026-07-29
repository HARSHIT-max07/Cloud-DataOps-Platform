function DatasetSummary({ analysis }) {

    if (!analysis) return null;

    const {
        dataset,
        profile,
        statistics,
    } = analysis;
  if (!dataset) return null;
  const formatBytes = (bytes) => {
    if (!bytes || bytes === 0) return "0 Bytes";

    const units = ["Bytes", "KB", "MB", "GB", "TB"];
    const index = Math.floor(Math.log(bytes) / Math.log(1024));

    return `${(bytes / Math.pow(1024, index)).toFixed(2)} ${units[index]}`;
};

  return (
    <div className="rounded-2xl border border-gray-700 bg-[#111827] p-6 space-y-6">

      <h2 className="text-2xl font-bold text-white">
        Dataset Summary
      </h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-xl border border-gray-700 bg-[#1F2937] p-5">
            <p className="text-sm text-gray-400">Rows</p>
            <p className="mt-2 text-3xl font-bold text-white">
            {dataset.rows.toLocaleString()}
            </p>
        </div>

        <div className="rounded-xl border border-gray-700 bg-[#1F2937] p-5">
            <p className="text-sm text-gray-400">Columns</p>
            <p className="mt-2 text-3xl font-bold text-white">
            {dataset.columns}
            </p>
        </div>

        <div className="rounded-xl border border-gray-700 bg-[#1F2937] p-5">
            <p className="text-sm text-gray-400">Memory Usage</p>
            <p className="mt-2 text-3xl font-bold text-white">
            {formatBytes(profile.memory_usage_kb * 1024)}
            </p>
        </div>

        <div className="rounded-xl border border-green-500 bg-green-500/10 p-5">
            <p className="text-sm text-green-300">Quality Score</p>
            <p className="mt-2 text-3xl font-bold text-green-400">
            {profile.quality_score}%
            </p>
        </div>

        </div>

        <div className="rounded-xl border border-gray-700 bg-[#1F2937] p-6">

        <h3 className="mb-5 text-xl font-semibold text-white">
            Data Quality
        </h3>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

            <div>
            <p className="text-sm text-gray-400">
                Missing Values
            </p>

            <p className="mt-2 text-2xl font-bold text-white">
                {profile.missing_values}
            </p>
            </div>

            <div>
            <p className="text-sm text-gray-400">
                Missing Percentage
            </p>

            <p className="mt-2 text-2xl font-bold text-yellow-400">
                {profile.missing_percentage}%
            </p>
            </div>

            <div>
            <p className="text-sm text-gray-400">
                Duplicate Rows
            </p>

            <p className="mt-2 text-2xl font-bold text-red-400">
                {profile.duplicate_rows}
            </p>
            </div>

        </div>

        </div>

        <div className="rounded-xl border border-gray-700 bg-[#1F2937] p-6">

            <h3 className="mb-5 text-xl font-semibold text-white">
                Dataset Profile
            </h3>

            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">

                <div>
                <p className="text-sm text-gray-400">
                    Numeric Columns
                </p>

                <p className="mt-2 text-2xl font-bold text-blue-400">
                    {profile.numeric_columns}
                </p>
                </div>

                <div>
                <p className="text-sm text-gray-400">
                    Categorical Columns
                </p>

                <p className="mt-2 text-2xl font-bold text-purple-400">
                    {profile.categorical_columns}
                </p>
                </div>

                <div>
                <p className="text-sm text-gray-400">
                    Boolean Columns
                </p>

                <p className="mt-2 text-2xl font-bold text-yellow-400">
                    {profile.boolean_columns}
                </p>
                </div>

                <div>
                <p className="text-sm text-gray-400">
                    Datetime Columns
                </p>

                <p className="mt-2 text-2xl font-bold text-cyan-400">
                    {profile.datetime_columns}
                </p>
                </div>

            </div>

            </div>

      <div className="rounded-xl border border-gray-700 bg-[#1F2937] p-6">

        <h3 className="mb-5 text-xl font-semibold text-white">
            Dataset Information
        </h3>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

            <div>
                <p className="text-sm text-gray-400">
                    Filename
                </p>

                <p className="mt-1 font-semibold text-white">
                    {dataset.filename}
                </p>
            </div>

            <div>
                <p className="text-sm text-gray-400">
                    Dataset Type
                </p>

                <p className="mt-1 font-semibold text-white">
                    CSV
                </p>
            </div>

            <div>
                <p className="text-sm text-gray-400">
                    Dataset Size
                </p>

                <p className="mt-1 font-semibold text-white">
                    {formatBytes(dataset.file_size_bytes)}
                </p>
            </div>

            <div>
                <p className="text-sm text-gray-400">
                    Memory Usage
                </p>

                <p className="mt-1 font-semibold text-white">
                    {formatBytes(profile.memory_usage_kb * 1024)}
                </p>
            </div>

        </div>

    </div>

      <div>

        <h3 className="text-lg font-semibold text-white mb-3">
          Column Names
        </h3>

        <div className="flex flex-wrap gap-2">

          {dataset.column_names.map((column) => (
            <span
              key={column}
              className="rounded-lg bg-blue-600 px-3 py-1 text-sm text-white"
            >
              {column}
            </span>
          ))}

        </div>

      </div>

      <div>

        <h3 className="text-lg font-semibold text-white mb-3">
          Data Types
        </h3>

        <div className="space-y-2">

          {Object.entries(dataset.data_types).map(([column, type]) => (
            <div
              key={column}
              className="flex justify-between border-b border-gray-700 pb-2"
            >
              <span className="text-gray-300">
                {column}
              </span>

              <span className="font-semibold text-green-400">
                {type}
              </span>

            </div>
          ))}

        </div>

      </div>

      <div className="rounded-xl border border-gray-700 bg-[#1F2937] p-6">

        <h3 className="mb-5 text-xl font-semibold text-white">
            Numeric Statistics
        </h3>

        {Object.keys(statistics).length === 0 ? (

            <p className="text-gray-400">
            No numeric columns found.
            </p>

        ) : (

            <div className="overflow-x-auto">

            <table className="min-w-full">

                <thead>

                <tr className="border-b border-gray-700 text-left text-gray-400">

                    <th className="pb-3">Column</th>
                    <th className="pb-3">Mean</th>
                    <th className="pb-3">Median</th>
                    <th className="pb-3">Min</th>
                    <th className="pb-3">Max</th>
                    <th className="pb-3">Std Dev</th>

                </tr>

                </thead>

                <tbody>

                {Object.entries(statistics).map(([column, values]) => (

                    <tr
                    key={column}
                    className="border-b border-gray-800"
                    >

                    <td className="py-3 font-medium text-white">
                        {column}
                    </td>

                    <td className="py-3 text-gray-300">
                        {values.mean}
                    </td>

                    <td className="py-3 text-gray-300">
                        {values.median}
                    </td>

                    <td className="py-3 text-gray-300">
                        {values.min}
                    </td>

                    <td className="py-3 text-gray-300">
                        {values.max}
                    </td>

                    <td className="py-3 text-gray-300">
                        {values.std}
                    </td>

                    </tr>

                ))}

                </tbody>

            </table>

            </div>

        )}

        </div>

    </div>
  );
}

export default DatasetSummary;