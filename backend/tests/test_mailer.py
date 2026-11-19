from mailer import build_email


def test_demo_email_lists_picks_and_escapes():
    c = build_email("<b>Asha</b>", "InspectionIQ — AI Product Demo / Evaluation", "TEST Org",
                    {"Sensor & data types": ["LiDAR", "Radiometric thermal"], "Asset sectors": []}, "")
    assert "InspectionIQ demo" in c["subject"]
    assert "LiDAR, Radiometric thermal" in c["html"] and "Asset sectors" not in c["html"]
    assert "&lt;b&gt;Asha&lt;/b&gt;" in c["html"]
    assert "Sensor &amp; data types" in c["html"] and "LiDAR, Radiometric thermal" in c["text"]


def test_brief_email_generic():
    c = build_email("Ravi", "General Inquiry", "TEST Org", {}, "Hello")
    assert c["subject"].startswith("Your request to PramIQ") and "Hello" in c["text"]
