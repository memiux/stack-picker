.PHONY: serve screenshot

serve:
	python3 -m http.server 8000

screenshot:
	node screenshot.js