import statistics


def detect_anomaly(values):
    if len(values) < 2:
        return []

    mean = statistics.mean(values)
    standard_deviation = statistics.stdev(values)

    if standard_deviation == 0:
        return []

    anomalies = []

    for value in values:
        z_score = abs((value - mean) / standard_deviation)

        if z_score > 2:
            anomalies.append(value)

    return anomalies
