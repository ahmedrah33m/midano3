import 'package:cached_network_image/cached_network_image.dart';
import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../theme/midan_colors.dart';
import '../theme/midan_spacing.dart';

/// User avatar with optional verified badge
class MidanAvatar extends StatelessWidget {
  final String? imageUrl;
  final String name;
  final double size;
  final bool verified;
  final bool ring;

  const MidanAvatar({
    super.key,
    this.imageUrl,
    required this.name,
    this.size = 40,
    this.verified = false,
    this.ring = false,
  });

  String get _initials {
    final parts = name.split(' ');
    return parts
        .take(2)
        .map((p) => p.isNotEmpty ? p[0] : '')
        .join()
        .toUpperCase();
  }

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: size,
      height: size,
      child: Stack(
        clipBehavior: Clip.none,
        children: [
          Container(
            decoration: ring
                ? BoxDecoration(
                    shape: BoxShape.circle,
                    border: Border.all(color: MidanColors.primary, width: 2),
                  )
                : null,
            child: CircleAvatar(
              radius: ring ? (size / 2 - 2) : (size / 2),
              backgroundColor: MidanColors.secondary,
              backgroundImage:
                  imageUrl != null ? CachedNetworkImageProvider(imageUrl!) : null,
              child: imageUrl == null
                  ? Text(
                      _initials,
                      style: TextStyle(
                        color: Colors.white,
                        fontWeight: FontWeight.w600,
                        fontSize: size * 0.35,
                      ),
                    )
                  : null,
            ),
          ),
          if (verified)
            Positioned(
              bottom: -2,
              right: -2,
              child: Container(
                padding: const EdgeInsets.all(2),
                decoration: BoxDecoration(
                  color: Theme.of(context).scaffoldBackgroundColor,
                  shape: BoxShape.circle,
                ),
                child: Icon(
                  LucideIcons.badgeCheck,
                  size: size * 0.4,
                  color: MidanColors.secondary,
                ),
              ),
            ),
        ],
      ),
    );
  }
}

/// Primary gradient button
class PrimaryButton extends StatefulWidget {
  final String label;
  final VoidCallback? onPressed;
  final bool loading;
  final bool disabled;
  final bool fullWidth;
  final IconData? icon;
  final String size;

  const PrimaryButton({
    super.key,
    required this.label,
    this.onPressed,
    this.loading = false,
    this.disabled = false,
    this.fullWidth = false,
    this.icon,
    this.size = 'md',
  });

  @override
  State<PrimaryButton> createState() => _PrimaryButtonState();
}

class _PrimaryButtonState extends State<PrimaryButton> {
  bool _isPressed = false;

  double get _height =>
      widget.size == 'sm' ? 36 : widget.size == 'lg' ? 52 : 44;
  double get _fontSize =>
      widget.size == 'sm' ? 12 : widget.size == 'lg' ? 16 : 14;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTapDown: (_) => setState(() => _isPressed = true),
      onTapUp: (_) => setState(() => _isPressed = false),
      onTapCancel: () => setState(() => _isPressed = false),
      onTap: widget.disabled || widget.loading ? null : widget.onPressed,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 100),
        transform:
            _isPressed ? (Matrix4.identity()..scale(0.98)) : Matrix4.identity(),
        constraints: BoxConstraints(
          minWidth: widget.fullWidth ? double.infinity : 0,
          minHeight: _height,
        ),
        decoration: BoxDecoration(
          gradient: const LinearGradient(
            colors: [MidanColors.primary, MidanColors.primaryDark],
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
          ),
          borderRadius: BorderRadius.circular(MidanRadius.lg),
          boxShadow: [
            BoxShadow(
              color: MidanColors.primary.withOpacity(0.4),
              blurRadius: 24,
              offset: const Offset(0, 8),
            ),
          ],
        ),
        padding: const EdgeInsets.symmetric(horizontal: 24),
        child: widget.loading
            ? const SizedBox(
                width: 20,
                height: 20,
                child: CircularProgressIndicator(
                  color: Colors.white,
                  strokeWidth: 2,
                ),
              )
            : Row(
                mainAxisSize:
                    widget.fullWidth ? MainAxisSize.max : MainAxisSize.min,
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  if (widget.icon != null) ...[
                    Icon(widget.icon, color: Colors.white, size: 16),
                    const SizedBox(width: 8),
                  ],
                  Text(
                    widget.label,
                    style: TextStyle(
                      color: Colors.white,
                      fontWeight: FontWeight.w600,
                      fontSize: _fontSize,
                    ),
                  ),
                ],
              ),
      ),
    );
  }
}

/// Circular icon button with optional badge
class MidanIconButton extends StatelessWidget {
  final IconData icon;
  final int? badge;
  final VoidCallback? onTap;
  final double size;

  const MidanIconButton({
    super.key,
    required this.icon,
    this.badge,
    this.onTap,
    this.size = 40,
  });

  @override
  Widget build(BuildContext context) {
    return Stack(
      children: [
        GestureDetector(
          onTap: onTap,
          child: Container(
            width: size,
            height: size,
            decoration: BoxDecoration(
              color: Theme.of(context).colorScheme.surface.withOpacity(0.1),
              shape: BoxShape.circle,
            ),
            child: Icon(icon,
                size: 16, color: Theme.of(context).colorScheme.onSurface),
          ),
        ),
        if (badge != null && badge! > 0)
          Positioned(
            top: -2,
            right: -2,
            child: Container(
              constraints: const BoxConstraints(minWidth: 16, minHeight: 16),
              padding: const EdgeInsets.symmetric(horizontal: 4),
              decoration: BoxDecoration(
                color: MidanColors.primary,
                borderRadius: BorderRadius.circular(8),
                border: Border.all(
                  color: Theme.of(context).scaffoldBackgroundColor,
                  width: 2,
                ),
              ),
              child: Center(
                child: Text(
                  badge! > 9 ? '9+' : badge.toString(),
                  style: const TextStyle(
                    color: Colors.white,
                    fontSize: 9,
                    fontWeight: FontWeight.bold,
                  ),
                ),
              ),
            ),
          ),
      ],
    );
  }
}

/// Colored pill tag
enum TagColor { defaultColor, primary, secondary, success, warning, error, accent }

class MidanTag extends StatelessWidget {
  final String label;
  final TagColor color;
  final double size;

  const MidanTag({
    super.key,
    required this.label,
    this.color = TagColor.defaultColor,
    this.size = 1,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: EdgeInsets.symmetric(
        horizontal: 8 * size,
        vertical: 2 * size,
      ),
      decoration: BoxDecoration(
        color: _bgColor(context),
        borderRadius: BorderRadius.circular(999),
      ),
      child: Text(
        label,
        style: TextStyle(
          fontSize: 9 * size,
          fontWeight: FontWeight.w600,
          color: _textColor(context),
        ),
      ),
    );
  }

  Color _bgColor(BuildContext context) {
    switch (color) {
      case TagColor.primary:
        return MidanColors.primary.withOpacity(0.1);
      case TagColor.secondary:
        return MidanColors.secondary.withOpacity(0.1);
      case TagColor.success:
        return MidanColors.success.withOpacity(0.1);
      case TagColor.warning:
        return MidanColors.warning.withOpacity(0.1);
      case TagColor.error:
        return MidanColors.error.withOpacity(0.1);
      case TagColor.accent:
        return MidanColors.accent.withOpacity(0.1);
      default:
        return Theme.of(context).colorScheme.surface.withOpacity(0.1);
    }
  }

  Color _textColor(BuildContext context) {
    switch (color) {
      case TagColor.primary:
        return MidanColors.primary;
      case TagColor.secondary:
        return MidanColors.secondary;
      case TagColor.success:
        return MidanColors.success;
      case TagColor.warning:
        return MidanColors.warning;
      case TagColor.error:
        return MidanColors.error;
      case TagColor.accent:
        return MidanColors.accent;
      default:
        return Theme.of(context).hintColor;
    }
  }
}

/// Section header with optional action
class SectionHeader extends StatelessWidget {
  final String title;
  final String? actionLabel;
  final VoidCallback? onAction;

  const SectionHeader({
    super.key,
    required this.title,
    this.actionLabel,
    this.onAction,
  });

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(
            title,
            style: const TextStyle(
              fontSize: 14,
              fontWeight: FontWeight.bold,
            ),
          ),
          if (actionLabel != null)
            GestureDetector(
              onTap: onAction,
              child: Text(
                actionLabel!,
                style: const TextStyle(
                  fontSize: 11,
                  fontWeight: FontWeight.w600,
                  color: MidanColors.primary,
                ),
              ),
            ),
        ],
      ),
    );
  }
}
