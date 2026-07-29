from pathlib import Path
import os
import pandas as pd


class DatasetService:

    @staticmethod
    def analyze_dataset(file_path: str):
        """
        Main method that orchestrates dataset analysis.
        """

        df = DatasetService._load_dataset(file_path)

        return {
            "dataset": DatasetService._basic_information(file_path, df),
            "profile": DatasetService._dataset_profile(df),
            "statistics": DatasetService._numeric_statistics(df),
        }

    @staticmethod
    def _load_dataset(file_path: str):
        """
        Loads CSV safely.
        """

        try:
            df = pd.read_csv(file_path)

        except Exception:
            df = pd.read_csv(file_path, header=None)

            df.columns = [
                f"Column_{i+1}"
                for i in range(len(df.columns))
            ]

        return df

    @staticmethod
    def _basic_information(file_path: str, df: pd.DataFrame):
        """
        Returns basic dataset information.
        """

        return {
            "filename": Path(file_path).name,
            "file_size_bytes": os.path.getsize(file_path),
            "rows": len(df),
            "columns": len(df.columns),
            "column_names": df.columns.tolist(),
            "data_types": {
                column: str(dtype)
                for column, dtype in df.dtypes.items()
            },
        }

    @staticmethod
    def _dataset_profile(df: pd.DataFrame):
        """
        Returns overall dataset profiling information.
        """

        memory_usage = round(
            df.memory_usage(deep=True).sum() / 1024,
            2,
        )

        total_missing = int(df.isnull().sum().sum())

        duplicate_rows = int(df.duplicated().sum())

        numeric_columns = int(
            len(df.select_dtypes(include="number").columns)
        )

        categorical_columns = int(
            len(df.select_dtypes(include="object").columns)
        )

        boolean_columns = int(
            len(df.select_dtypes(include="bool").columns)
        )

        datetime_columns = int(
            len(df.select_dtypes(include="datetime").columns)
        )

        total_cells = df.shape[0] * df.shape[1]

        missing_percentage = round(
            (total_missing / total_cells) * 100,
            2,
        ) if total_cells else 0

        quality_score = max(
            0,
            round(
                100
                - missing_percentage
                - (duplicate_rows / max(len(df), 1) * 20),
                2,
            ),
        )

        return {
            "memory_usage_kb": memory_usage,
            "missing_values": total_missing,
            "missing_percentage": missing_percentage,
            "duplicate_rows": duplicate_rows,
            "numeric_columns": numeric_columns,
            "categorical_columns": categorical_columns,
            "boolean_columns": boolean_columns,
            "datetime_columns": datetime_columns,
            "quality_score": quality_score,
        }

    @staticmethod
    def _numeric_statistics(df: pd.DataFrame):
        """
        Returns statistics for numeric columns only.
        """

        numeric_df = df.select_dtypes(include="number")

        statistics = {}

        for column in numeric_df.columns:

            statistics[column] = {
                "mean": round(float(numeric_df[column].mean()), 2),
                "median": round(float(numeric_df[column].median()), 2),
                "min": round(float(numeric_df[column].min()), 2),
                "max": round(float(numeric_df[column].max()), 2),
                "std": round(float(numeric_df[column].std()), 2)
                if len(numeric_df[column]) > 1
                else 0,
            }

        return statistics