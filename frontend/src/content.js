// Stages in the completed crypto data pipeline.
export const PIPELINE = {
  coingecko: {
    step: "01", name: "CoinGecko API", kind: "Source · REST API", status: "implemented",
    summary: "Public REST API that provides cryptocurrency market data.",
    detail: "The pipeline requests market data from CoinGecko and passes it to the Python ingestion layer.",
  },
  python: {
    step: "02", name: "Python", kind: "Ingestion · Producer", status: "implemented",
    summary: "Python code that pulls API responses and publishes them to Kafka.",
    detail: "Python handles ingestion by calling the CoinGecko API and producing records to a Kafka topic.",
  },
  kafka: {
    step: "03", name: "Apache Kafka", kind: "Streaming · 3 partitions", status: "implemented",
    summary: "Kafka topic configured with three partitions.",
    detail: "Events are distributed across three partitions and can be consumed in parallel, with ordering maintained within each partition.",
  },
  adls: {
    step: "04", name: "ADLS Gen2", kind: "Azure Data Lake Storage Gen2", status: "implemented",
    summary: "Cloud storage layer for the lakehouse data.",
    detail: "Azure Data Lake Storage Gen2 stores data moving out of Kafka and holds the Delta Lake tables for each medallion layer.",
  },
  bronze: {
    step: "05", name: "Bronze", kind: "Delta Lake · Raw", status: "implemented",
    summary: "Raw ingested records land as Delta tables.",
    detail: "The Bronze layer keeps data close to its original form and provides a raw history for downstream processing.",
  },
  silver: {
    step: "06", name: "Silver", kind: "Delta Lake · Refined", status: "implemented",
    summary: "Cleaned and structured records refined from Bronze.",
    detail: "The Silver layer refines Bronze data into structured tables for downstream modeling.",
  },
  gold: {
    step: "07", name: "Gold", kind: "Delta Lake · Curated", status: "planned",
    summary: "Planned: business-ready tables built from Silver.",
    detail: "The planned Gold layer will hold curated, analysis-ready tables derived from Silver.",
  },
  dbsql: {
    step: "08", name: "Databricks SQL", kind: "Analytics · Serving", status: "planned",
    summary: "Planned: SQL analytics on top of the Gold layer.",
    detail: "The planned Databricks SQL stage will query Gold tables for analysis and reporting.",
  },
};
