LABELS = ["NORMAL", "WATCH", "WARNING", "DANGER"]

def determine_alert_level(river_m, rain_mmh, rise_m_per_h,
                          sensor_ok, forecast_24h_mm):
    if not sensor_ok:
        if forecast_24h_mm >= 150:
            return "WARNING"
        return "NO_DATA"

    level = 0
    if river_m >= 5.0:
        level = 3
    elif river_m >= 4.0:
        level = 2
    elif river_m >= 3.0:
        level = 1

    if rain_mmh >= 70:
        level = max(level, 3)
    elif rain_mmh >= 50:
        level = max(level, 2)
    elif rain_mmh >= 30:
        level = max(level, 1)

    if rise_m_per_h > 0.5 and 0 < level < 3:
        level += 1

    return LABELS[level]
