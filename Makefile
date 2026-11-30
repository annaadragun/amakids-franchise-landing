PORT ?= 4173

.PHONY: dev
dev:
	@printf 'Home: http://127.0.0.1:%s/\nMental Arithmetic: http://127.0.0.1:%s/programs/mental-arithmetic/\nEnglish: http://127.0.0.1:%s/programs/english/\n' $(PORT) $(PORT) $(PORT)
	@ruby -run -e httpd -- -b 127.0.0.1 -p $(PORT) ready-for-develop
