import argparse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
import webbrowser


ROOT = Path(__file__).resolve().parent


class BirthdayGiftHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        if urlsplit(self.path).path == "/":
            self.path = "/birthday.html"
        super().do_GET()


def main():
    parser = argparse.ArgumentParser(description="Run the birthday surprise page.")
    parser.add_argument("--port", type=int, default=4174, help="Local port to use (default: 4174)")
    args = parser.parse_args()

    with ThreadingHTTPServer(("127.0.0.1", args.port), BirthdayGiftHandler) as server:
        url = "http://127.0.0.1:{}/".format(server.server_port)
        print("Birthday surprise is ready at {}".format(url), flush=True)
        webbrowser.open(url)
        server.serve_forever()


if __name__ == "__main__":
    main()
