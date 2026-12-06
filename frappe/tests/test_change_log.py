import subprocess
from contextlib import chdir
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest import TestCase
from unittest.mock import patch

from frappe.utils.change_log import get_app_last_commit_ref, get_versions


class TestAppVersions(TestCase):
	def setUp(self):
		root = Path(self.enterContext(TemporaryDirectory()))
		sites = root / "sites"
		sites.mkdir()
		self.app = root / "apps" / "test_app"
		self.app.mkdir(parents=True)
		self.enterContext(chdir(sites))
		self.enterContext(patch("frappe.get_installed_apps", return_value=["test_app"]))
		self.enterContext(
			patch("frappe.get_hooks", return_value={"app_title": ["Test App"], "app_description": ["Test"]})
		)
		self.enterContext(patch("frappe.get_attr", return_value="1.2.3"))

	def git(self, *args, directory=None):
		return subprocess.check_output(["git", "-C", directory or self.app, *args], text=True).strip()

	def init_git(self, directory):
		self.git("init", "--quiet", directory=directory)
		self.git(
			"-c",
			"user.name=Test",
			"-c",
			"user.email=test@example.invalid",
			"-c",
			"commit.gpgsign=false",
			"commit",
			"--allow-empty",
			"--quiet",
			"-m",
			"Fixture",
			directory=directory,
		)
		return self.git("rev-parse", "HEAD", directory=directory)

	def test_system_manager_gets_full_commit_for_detached_checkout(self):
		commit = self.init_git(self.app)
		self.git("checkout", "--quiet", "--detach", commit)

		with patch("frappe.get_roles", return_value=["System Manager"]):
			version = get_versions()["test_app"]

		self.assertEqual(version["commit"], commit)
		self.assertEqual(version["branch"], "HEAD")
		self.assertEqual(version["version"], "1.2.3")
		self.assertEqual(get_app_last_commit_ref("test_app"), self.git("rev-parse", "--short=7", "HEAD"))

	def test_system_manager_gets_null_when_only_parent_has_git_metadata(self):
		self.init_git(self.app.parent.parent)

		with patch("frappe.get_roles", return_value=["System Manager"]):
			self.assertIsNone(get_versions()["test_app"]["commit"])

	def test_other_users_keep_existing_response(self):
		with patch("frappe.get_roles", return_value=["Sales User"]):
			version = get_versions()["test_app"]

		self.assertEqual(
			version, {"title": "Test App", "description": "Test", "branch": "", "version": "1.2.3"}
		)
